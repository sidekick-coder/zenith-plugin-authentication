import { NotFound, validator } from '@sidekick-coder/zenith-kit/shared'
import TokenProvider from '#server/providers/TokenProvider.ts'
import { TokenStatelessProvider } from '#server/providers/TokenStatelessProvider.ts'
import type { TokenGenerateInputSchema, TokenGenerateSchema } from '#shared/schemas/tokenSchema.ts'
import { tokenSchema } from '#shared/schemas/tokenSchema.ts'

export default class TokenService {
    public selected: string
    public providers: Map<string, TokenProvider> = new Map()

    constructor() {
        const stateless = new TokenStatelessProvider()

        this.register(TokenStatelessProvider)

        this.selected = stateless.id
    }

    public register(provider: TokenProvider | typeof TokenProvider): void {
        let p = provider as TokenProvider

        if (typeof provider === 'function') {
            p = new provider()
        }

        this.providers.set(p.id, p)
    }

    public findProvider(id: string): TokenProvider {
        const provider = this.providers.get(id)

        if (!provider) {
            throw new NotFound('TokenProvider')
        }

        return provider
    }

    public async generate(payload: TokenGenerateInputSchema) {
        const options = validator.validate(payload, tokenSchema.generate)

        const provider = this.findProvider(this.selected)

        return provider.generate(options)
    }

    public async verify(token: string) {
        return this.findProvider(this.selected).verify(token)
    }

    public async revoke(token: string) {
        return this.findProvider(this.selected).revoke(token)
    }
}
