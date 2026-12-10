import { defineHandlerMiddleware } from '@sidekick-coder/zenith-kit/server'
import NotAllowed from '#shared/exceptions/NotAllowed.ts'
import auth from '#server/facades/auth.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default defineHandlerMiddleware(async (ctx) => {
    const { request, cookie, addContext } = ctx

    const log = {
        url: ctx.request.originalUrl,
        middleware: 'auth:required',
        user: ctx['auth:user'],
    }

    if (!auth.config.enabled) {
        if (auth.debug) {
            auth.logger.info('authentication disabled; access allowed', log)
        }

        return
    }

    let user = ctx['auth:user'] as UserSchema | undefined | null

    if (user) {
        if (auth.debug) {
            auth.logger.debug('authentication success', log)
        }

        return { user: user, }
    }

    let token = cookie.get(auth.cookieName)

    if (!token) {
        token = request.headers[auth.headerName] || ''
    }

    user = await auth.authenticate(token)

    log.user = user

    if (!user) {
        if (auth.debug) {
            auth.logger.debug('authentication failed', log)
        }

        throw new NotAllowed()
    }

    if (auth.debug) {
        auth.logger.debug('authentication success', log)
    }

    addContext('auth:user', user)

    return { user: user as UserSchema, }
})
