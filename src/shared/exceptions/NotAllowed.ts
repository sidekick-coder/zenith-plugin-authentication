import { BaseException } from '@sidekick-coder/zenith-kit/shared'

export default class extends BaseException {
    constructor() {
        super('Not allowed', 403)
    }
}

