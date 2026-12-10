import { defineListener } from '@sidekick-coder/zenith-kit/client'
import { lazy } from '@sidekick-coder/zenith-kit/shared'

export default defineListener('services:registered', ({ services }) => {
    services.guards.register('auth:required', lazy(() => import('#client/guards/required.ts')))
    services.guards.register('auth:guest', lazy(() => import('#client/guards/guest.ts')))
})
