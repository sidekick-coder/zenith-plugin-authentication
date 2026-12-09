import type { AuthEvents } from '@sidekick-coder/zenith-kit/server'
import type { AuthorizationEvents, AuthorizationMiddlewares } from '@sidekick-coder/zenith-plugin-authorization/server'
import type { AuthMiddlewares } from './contracts/middlewares'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract extends AuthEvents, AuthorizationEvents { }

    interface MiddlewareContract extends AuthMiddlewares, AuthorizationMiddlewares { }
}
