import { BaseException } from '@sidekick-coder/zenith-kit/shared'

export default class UserAlreadyExists extends BaseException {
    constructor() {
        super('User with the provided username or email already exists.', 409)
    }
}

