import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'
import userSchema from '#shared/schemas/userSchema.ts'

export default defineHandler(async ({ body, middleware }) => {
    await middleware('authenticate')

    await middleware('authorize', {
        action: 'manage',
        subject: 'User',
    })

    const payload = validator.validate(body, userSchema.create)

    return auth.create(payload)
})
