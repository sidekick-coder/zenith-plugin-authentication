<script setup lang="ts">
import { ref } from 'vue'
import { layout, route, config, useForm, toastErrorBag, fetcher, toast } from '@sidekick-coder/zenith-kit/client'
import { v } from '@sidekick-coder/zenith-kit/shared'
import { FormTextField, ZBtn, } from '@sidekick-coder/zenith-kit/components'

layout.setOptions({
    title: 'Log in',
    description: 'log in using your credentials',
})

const loading = ref(false)
const enableRegistration = config.get('auth.enable_registration', true)

let redirectTo = config.get('auth.redirect_to_on_login', '/')

if (route.query.redirect) {
    redirectTo = route.query.redirect as string
}

const schema = v.object({
    uuid: v.string(),
    password: v.string(),
})

const { handleSubmit, values, errorBag } = useForm(schema)

async function onSuccess() {
    loading.value = true

    const [error] = await fetcher.try('/api/auth/login', {
        method: 'POST',
        data: values,
    })

    if (error) {
        console.error(error)
        loading.value = false
        return
    }

    toast.success('Logged in successfully!')

    setTimeout(() => {
        window.location.href = redirectTo
    }, 500)
}

const onSubmit = handleSubmit(onSuccess, () => toastErrorBag(errorBag))

</script>

<template>
    <form 
        class="flex flex-col gap-6"
        @submit.prevent="onSubmit"
    >
        <div class="grid gap-6">
            <FormTextField
                name="uuid"
                :label="$t('Email/Username')"
                placeholder="me@example.com"
                autocomplete="email"
                autofocus
            />

            <div class="space-y-2">
                <FormTextField
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="Password"
                    autocomplete="current-password"
                />
                <div class="text-right">
                    <router-link
                        to="/auth/forget-password" 
                        class="text-sm underline"
                    >
                        {{ $t('Forgot password?') }}
                    </router-link>
                </div>
            </div>

            <z-btn
                type="submit"
                class="w-full"
                :loading="loading"
                :tabindex="4"
            >
                {{ $t('Log in') }}
            </z-btn>
        </div>

        <div
            v-if="enableRegistration"
            class="text-center text-sm"
        >
            {{ $t("Don't have an account?") }}
            <a 
                href="/auth/register" 
                class="underline"
            >
                {{ $t('Sign up') }}
            </a>
        </div>
    </form>
</template>
