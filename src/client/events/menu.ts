import { defineListener } from '@sidekick-coder/zenith-kit/client'

export default defineListener('menu:registered', ({ menu }) => {
    menu.add({
        label: $t('config'),
        icon: 'settings',
        group: $t('authentication'),
        layout: 'admin',
        to: '/admin/auth/config',
    })

    menu.add({
        label: $t('register'),
        icon: 'user-plus',
        group: $t('authentication'),
        layout: 'admin',
        to: '/admin/auth/register',
    })
})
