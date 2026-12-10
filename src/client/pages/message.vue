<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { layout } from '@sidekick-coder/zenith-kit/client'
import { ZBtn as Button } from '@sidekick-coder/zenith-kit/components'

const route = useRoute()

const message = computed(() => {
    const msg = route.query.message
    return (Array.isArray(msg) ? msg[0] : msg || 'No message provided') as string
})

const title = computed(() => {
    const t = route.query.title

    return (Array.isArray(t) ? t[0] : t || 'Message') as string
})

function load(){
    layout.setOptions({
        title: title.value,
        description: message.value,
    })
}

watch([title, message], load, { immediate: true })
</script>

<template>
    <div class="flex flex-col gap-6">
        <Button
            as-child
            class="w-full"
        >
            <RouterLink to="/auth/login">
                Return to Login
            </RouterLink>
        </Button>
    </div>
</template>
