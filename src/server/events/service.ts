import { config, container, defineListener, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import AuthService from '#server/services/AuthService.ts'
import type { ConfigSchemaInput } from '#shared/schemas/configSchema.ts'

export default defineListener('plugins:loaded', async () => {
    const auth = new AuthService({
        config: config.get<ConfigSchemaInput>('auth', {}),
        logger: logger.child({
            level: config.getOne(['auth.log_level', 'app.log_level'], 'info'),
            label: 'auth',
        }),
    })

    container.set(AuthService, auth)

    await emmitter.emitAndWait('auth:registered', { auth })
})
