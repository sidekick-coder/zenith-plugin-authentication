<script setup lang="ts">
import { ref } from 'vue'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormTextField, PageSubtitle, PageTitle, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { fetcher, toast, toastErrorBag, useForm } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'

const saving = ref(false)

const schema = validator.create(v => v.object({
    username: v.pipe(v.string(), v.minLength(3)),
    password: v.pipe(v.string(), v.minLength(6)),
    confirmPassword: v.pipe(v.string(), v.minLength(6)),
}))

const { handleSubmit, values, errorBag, resetForm } = useForm(schema)

async function onSuccess() {
    if (values.password !== values.confirmPassword) {
        toast.error($t('Passwords do not match'))
        return
    }

    saving.value = true

    const [error] = await fetcher.try('/api/auth/admin-register', {
        method: 'POST',
        data: values,
    })

    saving.value = false

    if (error) {
        return
    }

    toast.success($t('User created successfully'))
    resetForm()
}

const onSubmit = handleSubmit(onSuccess, () => toastErrorBag(errorBag))
</script>

<template>
    <form
        class="space-y-6"
        @submit.prevent="onSubmit"
    >
        <div>
            <PageTitle>{{ $t('Register user') }}</PageTitle>
            <PageSubtitle>
                {{ $t('Create a user account') }}
            </PageSubtitle>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{{ $t('Register user') }}</CardTitle>
                <CardDescription>
                    {{ $t('Create a user account') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
                <FormTextField
                    name="username"
                    :label="$t('Username')"
                    :disabled="saving"
                    autocomplete="username"
                />
                <FormTextField
                    name="password"
                    type="password"
                    :label="$t('Password')"
                    :disabled="saving"
                    autocomplete="new-password"
                />
                <FormTextField
                    name="confirmPassword"
                    type="password"
                    :label="$t('Confirm password')"
                    :disabled="saving"
                    autocomplete="new-password"
                />
            </CardContent>

            <CardFooter class="flex justify-end">
                <ZBtn
                    type="submit"
                    :loading="saving"
                    :disabled="saving"
                >
                    {{ $t('Create') }}
                </ZBtn>
            </CardFooter>
        </Card>
    </form>
</template>
