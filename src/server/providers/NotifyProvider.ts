import { NotImplemented } from '@sidekick-coder/zenith-kit/shared'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export interface PasswordResetPayload{
    user: UserSchema
    url: string
    email: string
}

export interface EmailVerificationPayload{
    user: UserSchema
    email: string
    url: string
}

export default class NotifyProvider {
    public async sendEmailVerification(payload: EmailVerificationPayload): Promise<void> {
        throw new NotImplemented(payload)
    }

    public async sendPasswordReset(payload: PasswordResetPayload): Promise<void> {
        throw new NotImplemented(payload)
    }

}
