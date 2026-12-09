import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

const command = new CliCommand('auth:login')
    .helpGroup('auth')
    .description('Login a user and return a token')
    .requiredOption('-u, --uuid <uuid>', 'email or username')
    .requiredOption('-p, --password <password>', 'user password')
    .action(async (options) => {
        const result = await auth.login(options.uuid, options.password)

        command.object({
            user: result.user,
            token: result.token.value,
        })
    })

export default command
