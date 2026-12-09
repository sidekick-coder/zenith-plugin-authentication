import { defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

export default defineAuthHandler(async (ctx) => {
    ctx.acl.authorize('manage', 'User')

    const payload = validator.validate(ctx.body, v => v.object({ user_id: v.number(), }))

    return auth.users.unverifyById(payload.user_id)
})
