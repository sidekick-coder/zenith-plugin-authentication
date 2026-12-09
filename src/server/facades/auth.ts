import { container } from '@sidekick-coder/zenith-kit/server'
import AuthService from '#server/services/AuthService.ts'

const auth = container.proxy(AuthService)

export default auth
