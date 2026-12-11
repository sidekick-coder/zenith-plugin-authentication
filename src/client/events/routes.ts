import { guard, defineListener } from '@sidekick-coder/zenith-kit/client'
import { h } from 'vue'
import Root from '../Root.vue'

function pages(files: Record<string, any>) {
    const result: Record<string, any> = {}

    for (const [path, mod] of Object.entries(files)) {
        result[path] = h(Root, {}, { default: () => h(mod.default) })
    }

    return result
}

export default defineListener('router:registered', ({ router }) => {
    router.addSource({
        files: import.meta.glob('../pages/**/*.vue', {
            eager: true,
            import: 'default' 
        }),
        exclude: ['admin'],
        strip: ['pages'],
        prefix: '/auth',
        layout: 'auth',
        guard: guard('auth:guest'),
    })

    router.addSource({
        files: pages(import.meta.glob('../pages/admin/**/*.vue', { eager: true })),
        strip: ['pages', 'admin'],
        prefix: '/admin/auth',
        layout: 'admin',
        guard: guard.required('auth:required'),
    })
})
