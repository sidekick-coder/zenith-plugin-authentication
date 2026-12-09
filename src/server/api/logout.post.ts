import { BaseException } from '@sidekick-coder/zenith-kit/shared'
import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ cookie }) => {
    const token = cookie.get('Authorization')

    if (!token) {
        throw new BaseException('Not logged in', 400)
    }

    await auth.logout(token)

    cookie.set('Authorization', '', {
        httpOnly: true,
        sameSite: true,
        expires: new Date(0),
    })

    return {
        success: true,
        message: 'Logged out',
    }
})
