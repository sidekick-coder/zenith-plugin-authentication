import { defineListener  } from '@sidekick-coder/zenith-kit/server'
import type { IdentitySchema } from '@sidekick-coder/zenith-plugin-authorization/shared'
import { getUser } from '#server/utils/getUser.ts'
import { getToken } from '#server/utils/getToken.ts'
import auth from '#server/facades/auth.ts'

export default defineListener('authorization:registered', async ({ authorization }) => {
    authorization.http.addResolver({
        id: 'auth',
        handler: async ({ context }) => {
            let user = getUser(context)
            const token = getToken(context)

            if (!user && token) {
                user = await auth.authenticate(token)
            }

            if (user) {
                const identity: IdentitySchema = {
                    id: String(user.id),
                    type: 'user',
                    attributes: user.serialize()
                }

                if (auth.debug) {
                    auth.logger.debug('access identity', identity)
                }

                return identity
            }
        }
    })
})
