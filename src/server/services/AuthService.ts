import { BaseException, NotFound } from '@sidekick-coder/zenith-kit/shared'
import { config, hasher, makeUrl  } from '@sidekick-coder/zenith-kit/server'
import TokenService from './TokenService.ts'
import type UserService from './UserService'
import type { UserCreateSchema, UserSchema } from '#shared/schemas/userSchema.ts'
import NotifyProvider from '#server/providers/NotifyProvider.ts'
import UserNotVerified from '#shared/exceptions/UserNotVerified.ts'
import InvalidCredendials from '#shared/exceptions/InvalidCredentials.ts'
import UserAlreadyExists from '#shared/exceptions/UserAlreadyExists.ts'


export default class AuthService {
    public static __container_entry_key = 'AuthService'

    public users: UserService
    public tokens: TokenService
    public notifyer: NotifyProvider

    public verificationEnabled: boolean
    public registrationEnabled: boolean

    constructor() {
        this.tokens = new TokenService()
        this.verificationEnabled = false 
        this.registrationEnabled = false
    }

    public static create() {
        return new AuthService()
    }

    async login(username: string, password: string) {
        const user = await this.users.findByUsername(username)

        if (!user) {
            throw new NotFound('User')
        }

        if (this.verificationEnabled && !user.verified_at) {
            throw new UserNotVerified()
        }

        const passwordMatches = await hasher.compare(password, user.password)

        if (!passwordMatches) {
            throw new InvalidCredendials()
        }

        const expires = config.get('auth.token_expires', '7d')

        const token = await this.tokens.generate({
            type: 'access',
            user_id: String(user.id),
            expires,
        })

        return {
            user,
            token,
        }
    }

    async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
        return hasher.compare(plainPassword, hashedPassword)
    }

    async hashPassword(password: string): Promise<string> {
        return hasher.hash(password)
    }

    async authenticate(tokenValue?: string | null) {
        if (!tokenValue) {
            return null
        }

        const token = await this.tokens.verify(tokenValue)

        if (!token) {
            return null
        }

        return await this.users.findById(token.user_id)
    }

    public async sendVerificationEmail(user: UserSchema): Promise<void> {
        if (!this.notifyer) {
            throw new BaseException('Email notifyer is set', 500)
        }

        const token = await this.tokens.generate({
            user_id: String(user.id),
            type: 'verify-email',
            expires: '1d'
        })
        
        // api request url for email verification
        const url = makeUrl('/api/auth/verify-email', { query: { token: token.value } })

        await this.notifyer.sendEmailVerification({
            user,
            url
        })
    }

    public async sendPasswordResetEmail(user: UserSchema): Promise<void> {
        if (!this.notifyer) {
            throw new BaseException('Email notifyer is set', 500)
        }

        const token = await this.tokens.generate({
            user_id: String(user.id),
            type: 'reset-password',
            expires: '1h',
        })
        
        // page url for password reset
        const url = makeUrl('/auth/reset-password', { query: { token: token.value } })

        await this.notifyer.sendPasswordReset({
            user,
            url
        })
    }

    async register(payload: UserCreateSchema) {
        const verificationEnabled = config.get('auth.enable_email_verification', false)

        const { username, email, password } = payload

        if (!this.registrationEnabled) {
            throw new BaseException('Registration is disabled', 403)
        }

        let exists = await this.users.findByUsername(username)

        if (!exists && email) {
            exists = await this.users.findByEmail(email)
        }

        if (exists) {
            throw new UserAlreadyExists()
        }

        const data = {
            name: username,
            email: email,
            username,
            password: password,
            verified_at: new Date() as Date | string | null
        }

        if (this.verificationEnabled && !this.notifyer) {
            throw new BaseException('Email verification is enabled but no notifyer is set', 500)
        }

        if (verificationEnabled) {
            data.verified_at = null
        }

        const user = await this.users.create(data)

        if (verificationEnabled) {
            await this.sendVerificationEmail(user)
        }

        return user
    }


    async logout(value: string) {
        return this.tokens.revoke(value)
    }

    public async verify(value: string): Promise<UserSchema> {
        const token = await this.tokens.verify(value)

        if (!token || token.type !== 'verify-email') {
            throw new BaseException('Invalid or expired token', 400)
        }

        return this.users.verifyById(Number(token?.user_id))
    }

    public async resetPassword(tokenValue: string, password: string) {
        const token = await this.tokens.verify(tokenValue)

        if (!token || token.type !== 'reset-password') {
            throw new BaseException('Invalid or expired token', 400)
        }

        const user = await this.users.findById(token.user_id)

        if (!user) {
            throw new NotFound('User')
        }

        await this.users.setPassword(user, password)

        await this.tokens.revoke(tokenValue)
    }

}
