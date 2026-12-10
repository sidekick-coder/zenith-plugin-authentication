import { defineMiddleware } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export default defineMiddleware(async ({ request, cookie, client, addContext }) => {

    let token = cookie.get(auth.cookieName)

    if (!token) {
        token = request.headers[auth.headerName] || ''
    }

    if (!token) {
        return
    }


    const user = await auth.authenticate(token)

    const log = {
        url: request.originalUrl,
        middleware: 'auth:silence',
        method: request.method,
        user: user,
    }

    if (auth.debug) {
        auth.logger.debug('user authenticated', log)
    }

    if (user) {
        addContext('auth:user', user)

        client.state.set('auth:user', user)
    }
})
