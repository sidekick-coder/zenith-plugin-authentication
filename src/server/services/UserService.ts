import type { UserSchema } from '#shared/schemas/userSchema.ts'

export default class UserService {
    public async findById(id: string | number): Promise<UserSchema | null> {

    }

    public async findByUsername(identifier: string): Promise<UserSchema | null> {

    }

    public async findByEmail(identifier: string): Promise<UserSchema | null> {

    }

    public async create(data: Partial<UserSchema>): Promise<UserSchema> {

    }

    public async verify(user: UserSchema): Promise<UserSchema> {

    }

    public async verifyById(id: string | number): Promise<UserSchema> {

    }

    public async setPassword(user: UserSchema, newPassword: string): Promise<UserSchema> {

    }
}
