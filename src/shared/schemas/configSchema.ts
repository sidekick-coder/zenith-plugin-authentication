import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { ValidatorInput, ValidatorOutput } from '@sidekick-coder/zenith-kit/shared'

export interface ConfigSchema extends ValidatorOutput<typeof configSchema> { }
export interface ConfigSchemaInput extends ValidatorInput<typeof configSchema> { }

export function configSchema() {
    return validator.create(v => v.object({
        enabled: v.optional(v.boolean(), false),
        log_level: v.optional(v.picklist(['error', 'warn', 'info', 'debug', 'verbose']), 'info'),
        verification_enabled: v.optional(v.boolean(), false),
        registration_enabled: v.optional(v.boolean(), true),
        token_expires: v.optional(v.string(), '1h'),
        cookie_name: v.optional(v.string(), 'authorization'),
        header_name: v.optional(v.string(), 'Authorization'),
    }))
}
