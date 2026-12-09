import * as v from 'valibot'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export type UserSchema = ValidatorOutput<typeof userSchema>
export interface UserCreateSchema extends ValidatorOutput<typeof userSchema.create> {}

const email = v.pipe(v.string(), v.email())
const username = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/))
const date = v.union([v.string(), v.date()])

function userSchema() {
    return v.object({
        id: v.number(),
        name: v.optional(v.string()),
        email: v.optional(email),
        username: username,
        password: v.string(),
        verified_at: v.nullable(date),
    })
}

userSchema.create = () => v.object({
    name: v.optional(v.string()),
    email: v.optional(email),
    username: username,
    password: v.pipe(v.string(), v.minLength(6)),
})

userSchema.update = () => v.partial(v.pick(userSchema(), ['name', 'email', 'username', 'password']))


export default userSchema

