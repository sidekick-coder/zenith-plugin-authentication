import { defineHandlerMiddleware } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export default defineHandlerMiddleware(async (ctx) => {
    let token = ctx.cookie.get('Authorization')
        || ctx.request.headers?.authorization
        || null

    if (token?.startsWith('Bearer ')) {
        token = token.slice(7)
    }

    const user = await auth.authenticate(token)

    if (user) {
        ctx.user = user
        ctx.token = token
    }

    return {
        user,
        token,
    }
})
