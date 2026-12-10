import { defineGuard, config } from '@sidekick-coder/zenith-kit/client'
import auth from '#client/facades/auth.ts'

export interface AuthGuardOptions {
    redirect?: string | ((to: any) => string)
}

export default defineGuard(async (ctx, options?: AuthGuardOptions) => {
    const { to } = ctx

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

    console.log('required auth', auth, exclude, to.path)

    if (!auth.user) {
        await auth.authenticate()
    }

    console.log('required auth', auth.user, exclude, to.path)

    if (!auth.user && !exclude.includes(to.path)) {
        return redirect
    }
})
