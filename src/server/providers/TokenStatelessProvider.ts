import { encrypt } from '@sidekick-coder/zenith-kit/server'
import { $try } from '@sidekick-coder/zenith-kit/shared'
import TokenProvider from './TokenProvider.ts'
import type { TokenGenerateSchema, TokenSchema } from '#shared/schemas/tokenSchema.ts'

export class TokenStatelessProvider extends TokenProvider {
    public id: string = 'stateless'

    public async generate(payload: TokenGenerateSchema): Promise<TokenSchema> {
        return {
            user_id: payload.user_id,
            value: encrypt.encryptObject(payload),
            type: payload.type,
            expires_at: payload.expires_at,
            created_at: payload.created_at,
        }
    }

    public async verify(token: string): Promise<TokenSchema | null> {
        const [error, decrypted] = $try.sync(() => encrypt.decryptObject<TokenGenerateSchema>(token))

        if (error) {
            return null
        }

        return {
            user_id: decrypted.user_id,
            value: token,
            type: decrypted.type,
            expires_at: decrypted.expires_at || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Default to 7 days
            created_at: new Date(),
        }
    }

    public async revoke(_token: string): Promise<void> {
        // Stateless tokens cannot be revoked, so this method does nothing.
    }
}
