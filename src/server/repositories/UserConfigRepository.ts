import { ConfigRepository } from '@sidekick-coder/zenith-kit/server'
import type ConfigService from '@sidekick-coder/zenith-kit/shared/services/ConfigService.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export interface UserConfigRepositoryOptions {
    id?: string | number
    username?: string
    email?: string
}

export default class UserConfigRepository extends ConfigRepository<UserSchema, UserConfigRepositoryOptions> {
    constructor(config: ConfigService) {
        super(config, 'auth.users', 'id')
    }

    public override query(options: UserConfigRepositoryOptions = {}): UserSchema[] {
        let users = super.query()

        if (options.id !== undefined) {
            users = users.filter(user => String(user.id) === String(options.id))
        }

        if (options.username !== undefined) {
            users = users.filter(user => user.username === options.username)
        }

        if (options.email !== undefined) {
            users = users.filter(user => user.email === options.email)
        }

        return users
    }

    public override async findById(id: string | number): Promise<UserSchema | null> {
        return this.query({ id }).at(0) || null
    }

    public override async create(data: Partial<UserSchema>): Promise<UserSchema> {
        const users = this.query()
        const id = users.reduce((highest, user) => Math.max(highest, Number(user.id) || 0), 0) + 1

        return super.create({
            ...data,
            id,
        })
    }

    public override async updateById(id: string | number, data: Partial<UserSchema>): Promise<UserSchema> {
        const users = this.query()
        const index = users.findIndex(user => String(user.id) === String(id))

        if (index === -1) {
            return super.updateById(String(id), data)
        }

        const updated = {
            ...users[index],
            ...data,
        } as UserSchema

        users[index] = updated
        this.config.set('auth.users', users)

        return updated
    }
}
