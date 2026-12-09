import type { AuthEvents } from '@sidekick-coder/zenith-kit/server'

declare module '@sidekick-coder/zenith-kit/server' {
    interface EventContract extends AuthEvents {

    }
}
