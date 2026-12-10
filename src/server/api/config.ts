import { config, defineHandler } from '@sidekick-coder/zenith-kit/server'

export default defineHandler(async ({ middleware }) => {
    await middleware('auth:required')

    await middleware('authorize', {
        action: 'read',
        subject: 'AuthConfig',
    })

    const values = config.get('auth', {})

    return {
        debug: values.debug ?? false,
        verification_enabled: values.verification_enabled ?? false,
        registration_enabled: values.registration_enabled ?? true,
        token_expires: values.token_expires ?? '1h',
    }
})
