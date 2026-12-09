import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { NotFound, validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

export default defineAuthHandler(async (ctx) => {
    ctx.acl.authorize('manage', 'User')

    const payload = validator.validate(ctx.body, v => v.object({ user_id: v.number(), }))

    const user = await auth.users.findById(payload.user_id)

    if (!user) {
        throw new NotFound('User')
    }

    await auth.sendVerificationEmail(user)

    return { success: true }
})
