import { defineHandler } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'
import { getToken } from '#server/utils/getToken.ts'

export default defineHandler(async (ctx) => {
    const user = await auth.authenticate(getToken(ctx))

    return { user }
})
