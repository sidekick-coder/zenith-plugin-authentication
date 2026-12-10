import path from 'node:path'
import { defineListener, config } from '@sidekick-coder/zenith-kit/server'
import { lazy } from '@sidekick-coder/zenith-kit/shared'

export default defineListener('router:registered', ({ router }) => {
    router.use(lazy(() => import('#server/middlewares/client.ts')))

    if (config.get('auth.enable_silence_middleware', false)) {
        router.use(lazy(() => import('#server/middlewares/silence.ts')))
    }

    router.addSource({
        id: 'authentication',
        prefix: '/api/auth',
        directory: path.resolve(import.meta.dirname, '../api'),
    })
})
