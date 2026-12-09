<script setup lang="ts">
import { useLayoutOptions } from '@sidekick-coder/zenith-kit/client'
import { computed } from 'vue'

const options = useLayoutOptions()

const title = computed(() => options.value.title || '')
const description = computed(() => options.value.description || '')
</script>

<template>
    <div class="relative flex min-h-screen flex-col items-center justify-center px-4">
        <div class="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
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
</template>
