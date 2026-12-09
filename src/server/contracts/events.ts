import type AuthService from '#server/services/AuthService.ts'

export interface AuthEvents {
    'auth:registered': {
        auth: AuthService
    }
}
