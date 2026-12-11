import { defineGuard, config } from '@sidekick-coder/zenith-kit/client'
import auth from '#client/facades/auth.ts'

export interface AuthGuardOptions {
    redirect?: string | ((to: any) => string)
}

export default defineGuard(async (ctx, options?: AuthGuardOptions) => {
    const { to } = ctx

    const meta = {
        url: to.fullPath,
        guard: 'auth:required',
    }

    const enabled = auth.config.enabled

    if (!enabled) {
        auth.logger.warn('authentication disabled; access allowed', meta)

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
        auth.logger.debug('authentication failed', meta)
        return redirect
    }

    auth.logger.debug('authentication success', meta)
})
