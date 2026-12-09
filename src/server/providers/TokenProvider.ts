import { createId, NotImplemented  } from '@sidekick-coder/zenith-kit/shared'
import type { TokenSchema, TokenGenerateSchema } from '#shared/schemas/tokenSchema.ts'

export default class TokenProvider {
    public id: string
    public description: string

    constructor() {
        this.id = this.id || createId('unknown')
    }

    public generate(payload: TokenGenerateSchema): Promise<TokenSchema> {
        throw new NotImplemented({ payload, })
    }

    public verify(token: string): Promise<TokenSchema | null> {
        throw new NotImplemented({ token, })
    }

    public revoke(token: string): Promise<void> {
        throw new NotImplemented({ token, })
    }
}
