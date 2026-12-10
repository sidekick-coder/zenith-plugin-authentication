import { BaseException } from '@sidekick-coder/zenith-kit/shared'
import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'
import { getToken } from '#server/utils/getToken.ts'

export default defineHandler(async (context) => {
    const { cookie } = context

    const token = getToken(context)

    if (!token) {
        throw new BaseException('Not logged in', 400)
    }

    await auth.logout(token)

    cookie.set(auth.cookieName, '', {
        httpOnly: true,
        sameSite: true,
        expires: new Date(0),
    })

    return {
        success: true,
        message: 'Logged out',
    }
})
