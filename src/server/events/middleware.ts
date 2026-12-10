import { defineListener } from '@sidekick-coder/zenith-kit/server'
import { lazy } from '@sidekick-coder/zenith-kit/shared'

export default defineListener('services:registered', ({ services }) => {
    services.middlewares.register('auth:required', lazy(() => import('#server/middlewares/required.ts')))
})
