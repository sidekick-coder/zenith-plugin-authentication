import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export function getToken({ cookie, request }: HttpContext) {
    let token = cookie.get(auth.cookieName)

    if (!token) {
        token = request.headers[auth.headerName] || ''
    }

    return token
}
