import { AuthService, container } from '@sidekick-coder/zenith-kit/client'

const auth = container.proxy(AuthService)

export default auth
