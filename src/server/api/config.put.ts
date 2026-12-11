import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authenticate')

    await middleware('authorize', {
        action: 'update',
        subject: 'AuthConfig',
    })

    const payload = validator.validate(body, configSchema)

    config.set('auth.enabled', payload.enabled)
    config.set('auth.log_level', payload.log_level)
    config.set('auth.verification_enabled', payload.verification_enabled)
    config.set('auth.registration_enabled', payload.registration_enabled)
    config.set('auth.token_expires', payload.token_expires)
    config.set('auth.cookie_name', payload.cookie_name)
    config.set('auth.header_name', payload.header_name)

    auth.setConfig(payload)
    auth.logger.setLevel(payload.log_level)

    return config.get('auth', {})
})
