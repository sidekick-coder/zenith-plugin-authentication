import { config, container, defineListener, emmitter, logger } from '@sidekick-coder/zenith-kit/server'
import AuthService from '#server/services/AuthService.ts'

export default defineListener('plugins:loaded', async () => {
    const auth = new AuthService({
        debug: config.getOne(['auth.debug', 'app.debug'], false),
        verificationEnabled: config.get('auth.verification_enabled', false),
        registrationEnabled: config.get('auth.registration_enabled', false),
        tokenExpires: config.get('auth.token_expires', '1h'),

        logger: logger.child({ label: 'auth' }),
    })

    container.set(AuthService, auth)

    await emmitter.emitAndWait('auth:registered', { auth })
})
