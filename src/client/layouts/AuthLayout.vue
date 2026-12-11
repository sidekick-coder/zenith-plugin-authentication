<script setup lang="ts">
import { useLayoutOptions } from '@sidekick-coder/zenith-kit/client'
import { computed } from 'vue'
import { ZShadowRender } from '@sidekick-coder/zenith-kit/components'
import css from '#client/assets/styles.css?url'

const options = useLayoutOptions()

const title = computed(() => options.value.title || 'Authentication')
const description = computed(() => options.value.description || 'Authentication is required to access this page.')
</script>

<template>
    <z-shadow-render :link="{ rel: 'stylesheet', href: css }">
        <div class="relative flex min-h-screen flex-col items-center justify-center px-4">
            <div class="mx-auto flex w-full flex-col justify-center space-y-6 max-w-sm">
                <div class="flex flex-col space-y-2 text-center">
                    <h1
                        v-if="title"
                        class="text-xl font-medium tracking-tight"
                    >
                        {{ title }}
                    </h1>
                    <p
                        v-if="description"
                        class="text-sm text-muted-foreground"
                    >
                        {{ description }}
                    </p>
                </div>
                <slot />
            </div>
        </div>
    </z-shadow-render>
</template>
