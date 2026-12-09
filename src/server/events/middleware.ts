import { defineListener } from '@sidekick-coder/zenith-kit/server'
import authenticate from '#server/middlewares/authenticate.ts'

export default defineListener('services:registered', ({ services }) => {
    services.middlewares.register('authenticate', authenticate)
})
