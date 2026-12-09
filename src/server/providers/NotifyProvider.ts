import type { UserSchema } from '#shared/schemas/userSchema.ts'

export interface PasswordResetPayload{
    user: UserSchema
    url: string
}

export interface EmailVerificationPayload{
    user: UserSchema
    url: string
}

export default class AuthNotifyService {
    public async sendEmailVerification(payload: EmailVerificationPayload): Promise<void> {
        const error = new Error('Not implemented')

        Object.assign(error, { payload })

        throw error
    }

    public async sendPasswordReset(payload: PasswordResetPayload): Promise<void> {
        const error = new Error('Not implemented')

        Object.assign(error, { payload })

        throw error
    }

}
