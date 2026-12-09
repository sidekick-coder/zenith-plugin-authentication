<script setup lang="ts">
import { onMounted, ref } from 'vue'
import css from './assets/styles.css?inline'

const host = ref<HTMLElement>()
const container = ref<HTMLElement>()

onMounted(() => {
    const shadow = host.value!.attachShadow({ mode: 'open' })

    const style = document.createElement('style')
    style.textContent = css
    shadow.appendChild(style)

    container.value = document.createElement('div')
    shadow.appendChild(container.value)
})
</script>

<template>
    <div ref="host" />
    <Teleport
        v-if="container"
        :to="container"
    >
        <slot />
    </Teleport>
</template>
