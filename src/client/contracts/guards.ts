import type { OmitFirst } from '@sidekick-coder/zenith-kit/shared'

export interface AuthGuards {
    authenticated: OmitFirst<typeof import('#client/guards/authenticated.ts').default>;
}
