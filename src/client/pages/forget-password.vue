<script setup lang="ts">
import { ref } from 'vue'
import { FormTextField, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { fetcher, layout, toast, useForm } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'

const isLoading = ref(false)
const emailSent = ref(false)

layout.setOptions({
    title: 'Forgot your password?',
    description: 'Enter your email to receive a password reset link',
})

const schema = validator.create(v => v.object({ email: v.pipe(v.string(), v.email()) }))

const { handleSubmit } = useForm(schema)

const onSubmit = handleSubmit(async (data) => {
    isLoading.value = true

    const [error] = await fetcher.try('/api/auth/forget-password', {
        method: 'POST',
        data,
    })

    isLoading.value = false

    if (error) {
        return
    }

    emailSent.value = true

    toast.success($t('Password reset email sent!'))
})
</script>

<template>
    <form 
        v-if="!emailSent"
        class="flex flex-col gap-6"
        @submit.prevent="onSubmit"
    >
        <div class="grid gap-6">
            <FormTextField
                name="email"
                type="email"
                :label="$t('Email')"
                :placeholder="$t('Enter your email')"
                autocomplete="email"
                autofocus
            />

            <z-btn
                type="submit"
                class="w-full"
                :disabled="isLoading"
                :loading="isLoading"
            >
                {{ $t('Send Reset Link') }}
            </z-btn>
        </div>

        <div class="text-center text-sm">
            {{ $t('Remember your password?') }}
            <a 
                href="/auth/login" 
                class="underline"
            >
                {{ $t('Log in') }}
            </a>
        </div>
    </form>

    <div
        v-else
        class="flex flex-col gap-6"
    >
        <div class="text-center space-y-4">
            <p class="text-sm text-muted-foreground">
                {{ $t('We have sent a password reset link to your email address. Please check your inbox and follow the instructions.') }}
            </p>
        </div>

        <div class="text-center text-sm">
            <a 
                href="/auth/login" 
                class="underline"
            >
                {{ $t('Back to login') }}
            </a>
        </div>
    </div>
</template>
