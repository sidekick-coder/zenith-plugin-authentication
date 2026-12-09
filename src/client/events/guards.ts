import { container, defineListener } from '@sidekick-coder/zenith-kit/client'
import AuthService from '#client/services/AuthService.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'
import authenticated from '#client/guards/authenticated.ts'

export default defineListener('services:registered', ({ services }) => {
    services.guards.register('authenticated', authenticated)

})
