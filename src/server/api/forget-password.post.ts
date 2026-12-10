import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ body }) => {
    const data = validator.validate(body, v => v.object({ email: v.pipe(v.string(), v.email()), }))

    if (!auth.notifyer) {
        throw new BaseException('Notifyer service is not configured')
    }

    const user = await auth.users.findByEmail(data.email)

    if (!user && auth.debug) {
        auth.logger.debug(`Password reset requested for non-existing email: ${data.email}`)
    }

    if (user) {
        await auth.sendPasswordResetEmail(user)
    }

    return { success: true }
})
