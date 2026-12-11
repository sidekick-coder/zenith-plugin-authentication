<script setup lang="ts">
import { computed } from 'vue'
import { ZBtn, ZIcon } from '@sidekick-coder/zenith-kit/components'
import auth from '#client/facades/auth.ts'

const isLoggedIn = computed(() => auth.user)

async function handleLogout() {
    await auth.logout({ redirect: '/auth/login' })
}
</script>
<template>
    <div class="flex flex-wrap gap-3 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
        <div class="group transform transition-all duration-300 hover:scale-105 hover:-translate-y-1">
            <z-btn
                v-if="isLoggedIn"
                class="shadow-lg hover:shadow-xl transition-all duration-300"
                variant="destructive"
                @click="handleLogout"
            >
                <z-icon
                    class="mr-2"
                    name="log-out"
                />
                {{ $t('Logout') }}
            </z-btn>
        </div>

        <div class="group transform transition-all duration-300 hover:scale-105 hover:-translate-y-1">
            <z-btn
                v-if="!isLoggedIn"
                class="shadow-lg hover:shadow-xl transition-all duration-300"
                to="/auth/login"
            >
                <z-icon
                    class="mr-2"
                    name="log-in"
                />
                {{ $t('Login') }}
            </z-btn>
        </div>

        <div
            v-if="isLoggedIn || !auth.config.enabled"
            class="group transform transition-all duration-300 hover:scale-105 hover:-translate-y-1"
        >
            <z-btn
                class="shadow-lg hover:shadow-xl transition-all duration-300"
                to="/admin"
            >
                <z-icon
                    class="mr-2"
                    name="layout-dashboard"
                />
                {{ $t('Dashboard') }}
            </z-btn>
        </div>
    </div>
</template>
