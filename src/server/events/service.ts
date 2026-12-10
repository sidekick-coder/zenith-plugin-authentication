import { config, container, defineListener, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import AuthService from '#server/services/AuthService.ts'
import type { ConfigSchema, ConfigSchemaInput } from '#shared/schemas/configSchema.ts'

export default defineListener('plugins:loaded', async () => {
    const auth = new AuthService({
        debug: config.getOne(['auth.debug', 'app.debug'], false),
        config: config.get<ConfigSchemaInput>('auth', {}),
        logger: logger.child({ label: 'auth' }),
    })

    container.set(AuthService, auth)

    await emmitter.emitAndWait('auth:registered', { auth })
})
