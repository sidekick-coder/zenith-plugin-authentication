import { BaseException, LoggerService, NotFound, validator } from '@sidekick-coder/zenith-kit/shared'
import { hasher, makeUrl  } from '@sidekick-coder/zenith-kit/server'
import TokenService from './TokenService.ts'
import UserService from './UserService.ts'
import { configSchema } from '#shared/schemas/configSchema.ts'
import type { ConfigSchema, ConfigSchemaInput } from '#shared/schemas/configSchema.ts'
import type { UserCreateSchema, UserSchema } from '#shared/schemas/userSchema.ts'
import NotifyProvider from '#server/providers/NotifyProvider.ts'
import UserNotVerified from '#shared/exceptions/UserNotVerified.ts'
import InvalidCredendials from '#shared/exceptions/InvalidCredentials.ts'
import UserAlreadyExists from '#shared/exceptions/UserAlreadyExists.ts'
import User from '#shared/entities/User.ts'

export interface AuthServiceOptions {
    debug?: boolean
    config?: ConfigSchemaInput

    logger?: LoggerService
    notifyer?: NotifyProvider 
    tokens?: TokenService 
    users?: UserService
}


export default class AuthService {
    public static __container_key = 'AuthService'

    public debug: boolean
    public config: ConfigSchema
    public logger: LoggerService

    public users: UserService
    public tokens: TokenService
    public notifyer: NotifyProvider | null

    constructor(options: AuthServiceOptions = {}) {
        this.debug = options.debug ?? false

        this.config = validator.validate(options.config ?? {}, configSchema)

        this.logger = options.logger || new LoggerService()

        this.users = options.users || new UserService()
        this.notifyer = options.notifyer || null

        this.tokens = options.tokens || new TokenService()
    }

    get cookieName() {
        return this.config.cookie_name
    }

    get headerName() {
        return this.config.header_name
    }

    public setConfig(config: ConfigSchemaInput) {
        this.config = validator.validate(config, configSchema)

        if (this.debug) {
            this.logger.debug('config updated', this.config)
        }
    }

    public static create() {
        return new AuthService()
    }

    public setNotifyer(notifyer: NotifyProvider) {
        this.notifyer = notifyer

        if (this.debug) {
            this.logger.debug('Notifyer service set')
        }
    }

    async login(username: string, password: string) {
        if (!this.config.enabled) {
            throw new BaseException('Authentication is disabled', 403)
        }

        const user = await this.users.findByUsername(username)
            || await this.users.findByEmail(username)

        if (!user) {
            throw new NotFound('User')
        }

        if (this.config.verification_enabled && !user.verified_at) {
            throw new UserNotVerified()
        }

        const passwordMatches = await hasher.compare(password, user.password)

        if (!passwordMatches) {
            throw new InvalidCredendials()
        }

        const token = await this.tokens.generate({
            type: 'access',
            user_id: String(user.id),
            expires: this.config.token_expires,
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

        const user = await this.users.findById(token.user_id)

        if (user) {
            return new User(user)
        }

        return null
    }

    public async sendVerificationEmail(user: UserSchema): Promise<void> {
        if (!this.notifyer) {
            throw new BaseException('Email notifyer is set', 500)
        }

        if (!user.email) {
            throw new BaseException('User does not have an email', 400)
        }

        const email = user.email

        const token = await this.tokens.generate({
            user_id: String(user.id),
            type: 'verify-email',
            expires: '1d'
        })
        
        // api request url for email verification
        const url = makeUrl('/api/auth/verify-email', { query: { token: token.value } })

        await this.notifyer.sendEmailVerification({
            user,
            email,
            url
        })
    }

    public async sendPasswordResetEmail(user: UserSchema): Promise<void> {
        if (!this.notifyer) {
            throw new BaseException('Email notifyer is set', 500)
        }

        const email = user.email 

        if (!email) {
            throw new BaseException('User does not have an email', 400)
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
            email,
            url
        })

        if (this.debug) {
            this.logger.debug(`Password reset email sent to ${email} with token ${token.value}`)
        }
    }

    // create user ignoring registrationEnabled flag, used for admin user creation
    async create(payload: UserCreateSchema) {
        const { username, email, password } = payload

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

        if (this.config.verification_enabled && !this.notifyer) {
            throw new BaseException('Email verification is enabled but no notifyer is set', 500)
        }

        if (this.config.verification_enabled) {
            data.verified_at = null
        }

        const user = await this.users.create(data)

        if (this.config.verification_enabled) {
            await this.sendVerificationEmail(user)
        }

        return user
    }

    public async register(payload: UserCreateSchema) {
        if (!this.config.enabled || !this.config.registration_enabled) {
            throw new BaseException('Registration is disabled', 403)
        }

        return this.create(payload)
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
