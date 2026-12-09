import { defineMiddleware } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export default defineMiddleware(async (ctx) => {
    const { request, cookie } = ctx

    let token = cookie.get(auth.cookieName)

    if (!token) {
        token = request.headers[auth.headerName] || ''
    }

    if (!token) {
        return
    }

    const user = await auth.authenticate(token)

    if (auth.debug) {
        auth.logger.debug('Authenticated user', {
            user,
            token,
        })
    }

    if (user) {
        ctx.user = user
    }
})
