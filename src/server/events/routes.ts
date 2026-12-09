import path from 'node:path'
import { defineListener } from '@sidekick-coder/zenith-kit/server'
import silence from '#server/middlewares/silence.ts'

export default defineListener('router:registered', ({ router }) => {
    router.use(silence)

    router.addSource({
        id: 'authentication',
        prefix: '/api/auth',
        directory: path.resolve(import.meta.dirname, '../api'),
    })

})
