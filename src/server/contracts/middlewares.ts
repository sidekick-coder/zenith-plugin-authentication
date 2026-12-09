import type { OmitFirst } from '@sidekick-coder/zenith-kit/shared'
import type authenticate from '#server/middlewares/authenticate.ts'

export interface AuthMiddlewares {
    authenticate: OmitFirst<typeof authenticate>
}
