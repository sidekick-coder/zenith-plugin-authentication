import { config, container, defineListener } from '@sidekick-coder/zenith-kit/client'
import AuthService from '#client/services/AuthService.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default defineListener('plugins:loaded', async () => {
    const state = container.get<Record<string, any>>('state')

    let user = null as UserSchema | null

    if (state['auth:user']) {
        user = state['auth:user']
    }

    const auth = new AuthService({
        user,
        config: config.get('auth', {}),
    })

    if (!auth.user) {
        await auth.authenticate()
    }

    container.set(AuthService, auth)

})
