import type { OmitFirst } from '@sidekick-coder/zenith-kit/shared'

export interface AuthGuards {
    'auth:required': OmitFirst<typeof import('#client/guards/required.ts').default>;
    'auth:guest': OmitFirst<typeof import('#client/guards/guest.ts').default>;
}
