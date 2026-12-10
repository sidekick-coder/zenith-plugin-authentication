import { defineGuard, config, logger } from '@sidekick-coder/zenith-kit/client'
import auth from '#client/facades/auth.ts'

export interface AuthGuardOptions {
    redirect?: string | ((to: any) => string)
}

export default defineGuard(async (ctx, options?: AuthGuardOptions) => {
    const { to } = ctx

    const enabled = auth.config.enabled
    const debug = auth.config.debug

    if (!enabled) {
        if (debug) {
            logger.debug('authentication disabled; access allowed', {
                url: to.fullPath,
                guard: 'auth:required',
            })
        }

        return true
    }

    let redirect =  `/auth/login?redirect=${encodeURIComponent(to.fullPath)}`

    if (options?.redirect && typeof options.redirect === 'function') {
        redirect = options.redirect(to)
    }

    if (options?.redirect && typeof options.redirect === 'string') {
        redirect = options.redirect
    }

    const exclude = ['/auth/login', '/auth/register']

    if (config.has('auth.exclude_routes')) {
        exclude.push(...config.get('auth.exclude_routes'))
    }

    if (!auth.user) {
        await auth.authenticate()
    }

    if (!auth.user && !exclude.includes(to.path)) {
        return redirect
    }
})
