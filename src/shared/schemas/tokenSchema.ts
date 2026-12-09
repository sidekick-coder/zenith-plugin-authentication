import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

const v = validator.v

export type TokenSchema = ValidatorOutput<typeof tokenSchema>
export type TokenGenerateSchema = ValidatorOutput<typeof tokenSchema.generate>
export type TokenGenerateInputSchema = ValidatorInput<typeof tokenSchema.generate>

export function tokenSchema() {
    return v.object({
        user_id: v.string(),
        type: v.picklist(['access', 'reset-password', 'verify-email']),
        value: v.string(),
        expires_at: v.extras.date(),
        created_at: v.extras.date(),
    })
}

tokenSchema.generate = () => v.pipe(
    v.object({
        user_id: v.string(),
        type: v.picklist(['access', 'reset-password', 'verify-email']),
        expires: v.optional(v.extras.ms.futureDate())
    }),
    v.transform((data) => ({
        user_id: data.user_id,
        type: data.type,
        expires_at: data.expires || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Default to 7 days
        created_at: new Date(),
    }))
)

export default tokenSchema

