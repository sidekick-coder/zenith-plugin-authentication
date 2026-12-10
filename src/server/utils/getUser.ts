import type { HttpContext } from '@sidekick-coder/zenith-kit/server'
import type User from '#shared/entities/User.ts'

export function getUser(ctx: HttpContext): User | null {
    return ctx['auth:user'] || null
}
