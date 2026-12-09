import type { AuthGuards } from './contracts/guards'

declare module '@sidekick-coder/zenith-kit/client' {
    interface GuardContract extends AuthGuards {

    }
}
