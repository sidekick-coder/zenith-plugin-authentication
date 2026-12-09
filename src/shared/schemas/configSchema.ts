import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface ConfigSchema extends ValidatorOutput<typeof configSchema> { }

export function configSchema() {
    return validator.create(v => v.object({
        debug: v.optional(v.boolean()),
        verification_enabled: v.optional(v.boolean()),
        registration_enabled: v.optional(v.boolean()),
        token_expires: v.optional(v.string()),
    }))
}
