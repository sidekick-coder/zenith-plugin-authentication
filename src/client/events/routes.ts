import { guard, defineListener } from '@sidekick-coder/zenith-kit/client'
import type { DefineComponent } from 'vue'
import { h } from 'vue'
import Root from '../Root.vue'

const files = import.meta.glob<DefineComponent>('../pages/**/*.vue', { eager: true })
const pages: Record<string, any> = {}

for (const [path, mod] of Object.entries(files)) {
    pages[path] = h(Root, {}, { default: () => h(mod.default) })
}

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        files: pages,
        strip: ['pages'],
        prefix: '/auth',
        layout: 'auth',
        guards: [guard('authenticated')],
    })
})
