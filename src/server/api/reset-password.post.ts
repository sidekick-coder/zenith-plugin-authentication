import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ body }) => {
    const payload = validator.validate(body, v => v.object({
        token: v.string(),
        password: v.pipe(v.string(), v.minLength(6)),
    }))

    await auth.resetPassword(payload.token, payload.password)

    return { success: true }
})
