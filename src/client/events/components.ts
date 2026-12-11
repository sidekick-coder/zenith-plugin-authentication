import { defineListener } from '@sidekick-coder/zenith-kit/client'
import { defineAsyncComponent } from 'vue'

export default defineListener('services:registered', ({ services }) => {
    services.components.register({
        id: 'AdminLayoutMenu',
        area: 'AdminToolbar',
        component: defineAsyncComponent(() => import('#client/components/AdminUserMenu.vue')),
    })

    services.components.register({
        id: 'HelloBtn',
        area: 'hello.buttons',
        component: defineAsyncComponent(() => import('#client/components/HelloBtn.vue')),
    })
})
