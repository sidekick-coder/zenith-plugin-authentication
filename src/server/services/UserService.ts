import { NotFound } from '@sidekick-coder/zenith-kit/shared'
import type { UserSchema } from '#shared/schemas/userSchema.ts'
import UserProvider from '#server/providers/UserProvider.ts'
import UserConfigProvider from '#server/providers/UserConfigProvider.ts'

export default class UserService {
    public providers: Map<string, UserProvider>

    public selected: string

    constructor() {
        this.providers = new Map()

        const provider = new UserConfigProvider()

        this.register(provider)

        this.selected = provider.id
    }

    public register(provider: UserProvider | typeof UserProvider): void {
        let p = provider as UserProvider

        if (typeof provider === 'function') {
            p = new provider()
        }

        this.providers.set(p.id, p)
    }

    public findProvider(id: string): UserProvider {
        const provider = this.providers.get(id)

        if (!provider) {
            throw new NotFound('UserProvider')
        }

        return provider
    }

    public async findById(id: string | number): Promise<UserSchema | null> {
        return this.findProvider(this.selected).findById(id)
    }

    public async findByUsername(identifier: string): Promise<UserSchema | null> {
        return this.findProvider(this.selected).findByUsername(identifier)
    }

    public async findByEmail(identifier: string): Promise<UserSchema | null> {
        return this.findProvider(this.selected).findByEmail(identifier)
    }

    public async create(data: Partial<UserSchema>): Promise<UserSchema> {
        return this.findProvider(this.selected).create(data)
    }

    public async verify(user: UserSchema): Promise<UserSchema> {
        return this.findProvider(this.selected).verify(user)
    }

    public async unverify(user: UserSchema): Promise<UserSchema> {
        return this.findProvider(this.selected).unverify(user)
    }

    public async setPassword(user: UserSchema, newPassword: string): Promise<UserSchema> {
        return this.findProvider(this.selected).setPassword(user, newPassword)
    }

    public async findByIdOrFail(id: string | number): Promise<UserSchema> {
        const user = await this.findById(id)

        if (!user) {
            throw new NotFound('User')
        }

        return user
    }

    public async verifyById(id: string | number): Promise<UserSchema> {
        const user = await this.findByIdOrFail(id)

        return this.verify(user)
    }

    public async unverifyById(id: string | number): Promise<UserSchema> {
        const user = await this.findByIdOrFail(id)

        return this.unverify(user)
    }
}
