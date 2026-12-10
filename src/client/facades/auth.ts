import { container } from '@sidekick-coder/zenith-kit/client'
import AuthService from '#client/services/AuthService.ts'

const auth = container.proxy(AuthService)

export default auth
