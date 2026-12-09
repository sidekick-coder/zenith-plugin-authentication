import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ body }) => {
    const data = validator.validate(body, v => v.object({ email: v.pipe(v.string(), v.email()), }))

    const user = await auth.users.findByEmail(data.email)

    if (user) {
        await auth.sendPasswordResetEmail(user)
    }

    return { success: true }
})
