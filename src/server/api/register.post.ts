import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'
import userSchema from '#shared/schemas/userSchema.ts'

export default defineHandler(async ({ body, user }) => {
    if (user) {
        throw new BaseException('Already logged in', 403)
    }

    const credentials = validator.validate(body, userSchema.create)

    return auth.register(credentials)
})
