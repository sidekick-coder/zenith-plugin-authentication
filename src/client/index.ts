import { emmitter } from '@sidekick-coder/zenith-kit/client'
import { definePlugin } from '@sidekick-coder/zenith-kit/shared'

export default definePlugin(async () => {
    await emmitter.addSource({
        id: 'authentication',
        files: import.meta.glob('./events/*.ts'),
        
    })
})

