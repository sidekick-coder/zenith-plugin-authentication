import { defineMiddleware } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export default defineMiddleware(async ({ client }) => {
    client.config.set('auth', auth.config)
})
