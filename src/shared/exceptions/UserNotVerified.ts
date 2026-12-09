import { BaseException } from '@sidekick-coder/zenith-kit/shared'

export default class UserNotVerified extends BaseException {
    constructor() {
        super('User has not verified their email address.', 403)
    }
}

