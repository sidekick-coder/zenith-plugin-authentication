import { BaseException, validator } from '@sidekick-coder/zenith-kit/shared'
import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ body, cookie, user }) => {
    if (user) {
        throw new BaseException('Already logged in', 403)
    }

    const credentials = validator.validate(body, v => v.object({
        uuid: v.string(),
        password: v.string(),
    }))

    const result = await auth.login(credentials.uuid, credentials.password)
    const token = result.token.value

    cookie.set(auth.cookieName, token, {
        httpOnly: true,
        sameSite: true,
        maxAge: 1000 * 60 * 60 * 24 * 7,
    })

    return {
        user: result.user,
        token,
    }
})
