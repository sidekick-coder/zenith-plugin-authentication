import { fetcher, logger } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type LoggerService from '@sidekick-coder/zenith-kit/shared/services/LoggerService.ts'
import { configSchema } from '#shared/schemas/configSchema.ts'
import type { ConfigSchema } from '#shared/schemas/configSchema.ts'
import type { UserSchema } from '#shared/schemas/userSchema.ts'

interface LogoutOptions {
    redirect?: string
}

export interface AuthServiceOptions {
    user?: UserSchema | null
    config?: ConfigSchema
    logger?: LoggerService
}

export default class AuthService {
    public static __container_entry_key = 'AuthService'
    public user: UserSchema | null
    public config: ConfigSchema
    public logger: LoggerService

    constructor(options: AuthServiceOptions = {}) {
        this.user = options.user || null
        this.config = validator.validate(options.config ?? {}, configSchema)
        this.logger = options.logger || logger
    }

    public async logout(options?: LogoutOptions): Promise<void> {
        const [error] = await fetcher.try('/api/auth/logout', { method: 'POST' })

        if (error) {
            return
        }

        window.location.href = options?.redirect || '/'
    }

    public async findUser(){
        const [error, response] = await fetcher.try<{ user: UserSchema | null }>('/api/auth/me')

        if (error) {
            return null
        }

        return response?.user || null

    }

    public async authenticate(): Promise<void> {
        if (this.user) {
            return
        }

        this.user = await this.findUser()
    }

    public async refresh(): Promise<void> {
        this.user = await this.findUser()
    }
}

