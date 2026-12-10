<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { fetcher, layout, toast, useForm } from '@sidekick-coder/zenith-kit/client'
import { FormTextField, ZBtn as Button } from '@sidekick-coder/zenith-kit/components'

const isLoading = ref(false)
const token = ref('')

layout.setOptions({
    title: 'Reset Password',
    description: 'Reset your password using the token provided in the email.',
})

onMounted(() => {
    const urlParams = new URLSearchParams(window.location.search)
    token.value = urlParams.get('token') || ''
})

const schema = validator.create(v => v.object({
    password: v.pipe(v.string(), v.minLength(6)),
    confirmPassword: v.pipe(v.string(), v.minLength(6)),
}))

const { handleSubmit } = useForm(schema)

const onSubmit = handleSubmit(async (data) => {
    if (data.password !== data.confirmPassword) {
        toast.error($t('Passwords do not match'))
        return
    }

    if (!token.value) {
        toast.error($t('Invalid or missing token'))
        return
    }

    isLoading.value = true

    const [error] = await fetcher.try('/api/auth/reset-password', {
        method: 'POST',
        data: {
            token: token.value,
            password: data.password,
        },
    })

    if (error) {
        isLoading.value = false
        return
    }

    toast.success($t('Password reset successful!'))

    setTimeout(() => {
        window.location.href = '/auth/login'
    }, 500)
})
</script>

<template>
    <form 
        class="flex flex-col gap-6"
        @submit.prevent="onSubmit"
    >
        <div class="grid gap-6">
            <FormTextField
                name="password"
                type="password"
                :label="$t('New Password')"
                :placeholder="$t('Enter new password')"
                autocomplete="new-password"
                autofocus
            />

            <FormTextField
                name="confirmPassword"
                type="password"
                :label="$t('Confirm Password')"
                :placeholder="$t('Confirm new password')"
                autocomplete="new-password"
            />

            <Button
                type="submit"
                class="w-full"
                :disabled="isLoading"
            >
                <LoaderCircle
                    v-if="isLoading"
                    class="mr-2 h-4 w-4 animate-spin"
                />
                {{ $t('Reset Password') }}
            </Button>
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
</template>
