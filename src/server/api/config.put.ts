import { config, defineAuthHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'

export default defineAuthHandler(async ({ body, acl }) => {
    acl.authorize('update', 'Config', { key: 'auth' })

    const payload = validator.validate(body, configSchema)

    config.set('auth.debug', payload.debug)
    config.set('auth.verification_enabled', payload.verification_enabled)
    config.set('auth.registration_enabled', payload.registration_enabled)
    config.set('auth.token_expires', payload.token_expires)

    return config.get('auth', {})
})
