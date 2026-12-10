import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'

export default defineHandler(async ({ middleware }) => {
    await middleware('auth:required')

    await middleware('authorize', {
        action: 'read',
        subject: 'AuthConfig',
    })

    const values = config.get('auth', {})

    return validator.validate(values, configSchema)
})
