import type { AuthGuards } from './contracts/guards.ts'

export {}

declare module '@sidekick-coder/zenith-kit/client' {
    interface GuardContract extends AuthGuards {

    }
}
