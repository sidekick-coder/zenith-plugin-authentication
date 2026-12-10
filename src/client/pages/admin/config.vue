<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, FormSwitch, FormTextField, PageTitle, PageSubtitle, ZBtn, ZIcon } from '@sidekick-coder/zenith-kit/components'
import { fetcher, toast, toastErrorBag, useForm } from '@sidekick-coder/zenith-kit/client'
import { configSchema } from '#shared/schemas/configSchema.ts'

const loading = ref(false)
const saving = ref(false)

const { handleSubmit, resetForm, values, errorBag } = useForm(configSchema())

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try('/api/auth/config')

    if (error) {
        loading.value = false
        return
    }

    resetForm({ values: response })
    loading.value = false
}

async function onSuccess() {
    saving.value = true

    const [error] = await fetcher.try('/api/auth/config', {
        method: 'PUT',
        data: values,
    })

    if (error) {
        saving.value = false
        return
    }

    toast.success($t('Updated successfully'))
    saving.value = false
}

const onSubmit = handleSubmit(onSuccess, () => toastErrorBag(errorBag))

onMounted(load)
</script>

<template>
    <form @submit="onSubmit">
        <div class="mb-6 flex">
            <div class="flex-1">
                <PageTitle>{{ $t('Authentication config') }}</PageTitle>
                <PageSubtitle>
                    {{ $t('Configure authentication plugin') }}
                </PageSubtitle>
            </div>
            <div class="flex justify-end gap-2">
                <ZBtn
                    variant="outline"
                    size="icon"
                    :disabled="loading"
                    @click="load"
                >
                    <ZIcon
                        name="RotateCcw"
                        :class="{ 'animate-spin': loading }"
                    />
                </ZBtn>
                <ZBtn
                    type="submit"
                    :loading="saving"
                    :disabled="loading"
                >
                    {{ $t('Save') }}
                </ZBtn>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{{ $t('General') }}</CardTitle>
                <CardDescription>
                    {{ $t('General authentication configurations') }}
                </CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
                <FormSwitch
                    name="enabled"
                    :label="$t('Enabled')"
                    :hint="$t('Enable authentication (login and registration)')"
                    :disabled="loading || saving"
                />
                <FormSwitch
                    name="debug"
                    :label="$t('Debug')"
                    :hint="$t('Enable debug logs')"
                    :disabled="loading || saving"
                />
                <FormSwitch
                    name="verification_enabled"
                    :label="$t('Email verification')"
                    :hint="$t('Require users to verify their email address')"
                    :disabled="loading || saving"
                />
                <FormSwitch
                    name="registration_enabled"
                    :label="$t('Registration')"
                    :hint="$t('Allow new users to register. all users will have access to the dashboard, for more granular access control, use authorization plugin')"
                    :disabled="loading || saving"
                />
                <FormTextField
                    name="token_expires"
                    :label="$t('Token expiration')"
                    :hint="$t('How long access tokens remain valid, for example 1h or 7d')"
                    :disabled="loading || saving"
                />
            </CardContent>
        </Card>
    </form>
</template>
