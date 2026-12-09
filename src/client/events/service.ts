import { container, defineListener } from '@sidekick-coder/zenith-kit/client'
import AuthService from '#client/services/AuthService.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default defineListener('plugins:loaded', () => {
    const state = container.get<Record<string, any>>('state')

    let user = null as UserSchema | null

    if (state['auth:user']) {
        user = state['auth:user']
    }

    const auth = new AuthService({ user })

    container.set(AuthService, auth)

})
