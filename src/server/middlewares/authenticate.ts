import { defineHandlerMiddleware } from '@sidekick-coder/zenith-kit/server'
import type { UserSchema } from '@sidekick-coder/zenith-kit/shared'

export default defineHandlerMiddleware(async () => {
    // authenticate user
    return {} as UserSchema
})
