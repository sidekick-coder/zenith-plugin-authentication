import type { OmitFirst } from '@sidekick-coder/zenith-kit/shared'

export interface AuthMiddlewares {
    'auth:required': OmitFirst<typeof import('#server/middlewares/required.ts').default>;
}
