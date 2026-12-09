import { config, hasher } from '@sidekick-coder/zenith-kit/server'
import UserProvider from './UserProvider.ts'
import UserConfigRepository from '#server/repositories/UserConfigRepository.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default class UserConfigProvider extends UserProvider {
    public id = 'config'
    public repository: UserConfigRepository

    constructor() {
        super()

        this.repository = new UserConfigRepository(config)
    }

    public findById(id: string | number): Promise<UserSchema | null> {
        return this.repository.findById(id)
    }

    public findByUsername(username: string): Promise<UserSchema | null> {
        return this.repository.findOne({ username })
    }

    public findByEmail(email: string): Promise<UserSchema | null> {
        return this.repository.findOne({ email })
    }

    public async create(data: Partial<UserSchema>): Promise<UserSchema> {
        const payload = { ...data }

        if (payload.password) {
            payload.password = await hasher.hash(payload.password)
        }

        return this.repository.create(payload)
    }

    public async verify(user: UserSchema): Promise<UserSchema> {
        return this.repository.updateById(user.id, { verified_at: new Date(), })
    }

    public async unverify(user: UserSchema): Promise<UserSchema> {
        return this.repository.updateById(user.id, { verified_at: null, })
    }

    public async setPassword(user: UserSchema, newPassword: string): Promise<UserSchema> {
        return this.repository.updateById(user.id, { password: await hasher.hash(newPassword), })
    }
}
