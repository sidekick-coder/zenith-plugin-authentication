import { defineGuard } from '@sidekick-coder/zenith-kit/client'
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
            console.info('authentication disabled; access allowed', {
                url: to.fullPath,
                guard: 'auth:guest',
            })
        }

        return true
    }

    let redirect =  '/'

    if (options?.redirect && typeof options.redirect === 'function') {
        redirect = options.redirect(to)
    }

    if (options?.redirect && typeof options.redirect === 'string') {
        redirect = options.redirect
    }

    if (!auth.user){
        await auth.authenticate()
    }

    if (auth.user) {
        return redirect
    }

    return true
})
