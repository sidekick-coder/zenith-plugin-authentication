import { defineHandler, makeUrl } from '@sidekick-coder/zenith-kit/server'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

export default defineHandler(async ({ query, response }) => {
    const token = validator.validate(query.token, v => v.string())

    try {
        await auth.verify(token)
    } catch (error) {
        const url = makeUrl('/auth/message', {
            query: {
                title: $t('Email Verification Failed'),
                message: error instanceof Error
                    ? error.message
                    : $t('Invalid or expired email verification token'),
            },
        })

        response.redirect(url.toString())
        return
    }

    response.redirect(makeUrl('/auth/message', {
        query: {
            title: $t('Email Verified'),
            message: $t('Email verified successfully'),
        },
    }))
})
