import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('layout:registered', ({ layout }) => {
    layout.add({
        id: 'auth',
        component: () => import('#client/layouts/AuthLayout.vue'),
    })
})
