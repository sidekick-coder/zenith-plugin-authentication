import { NotImplemented } from '@sidekick-coder/zenith-kit/shared'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default class UserProvider {
    public id: string = 'unknown'

    public async findById(id: string | number): Promise<UserSchema | null> {
        throw new NotImplemented({ id })
    }

    public async findByUsername(username: string): Promise<UserSchema | null> {
        throw new NotImplemented({ username })
    }

    public async findByEmail(email: string): Promise<UserSchema | null> {
        throw new NotImplemented({ email })
    }

    public async create(data: Partial<UserSchema>): Promise<UserSchema> {
        throw new NotImplemented({ data })
    }

    public async verify(user: UserSchema): Promise<UserSchema> {
        throw new NotImplemented({ user })
    }

    public async unverify(user: UserSchema): Promise<UserSchema> {
        throw new NotImplemented({ user })
    }

    public async setPassword(user: UserSchema, newPassword: string): Promise<UserSchema> {
        throw new NotImplemented({
            user,
            newPassword,
        })
    }

}
