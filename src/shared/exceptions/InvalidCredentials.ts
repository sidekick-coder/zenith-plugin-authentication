import { BaseException } from '@sidekick-coder/zenith-kit/shared'

export default class InvalidCredendial extends BaseException {
    constructor() {
        super('Invalid credentials provided.', 401)
    }
}

