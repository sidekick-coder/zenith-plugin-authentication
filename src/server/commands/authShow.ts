import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import { NotFound } from '@sidekick-coder/zenith-kit/shared'
import auth from '#server/facades/auth.ts'

const command = new CliCommand('auth:show')
    .helpGroup('auth')
    .description('Show a user')
    .option('-i, --id <id>', 'user id')
    .option('-u, --username <username>', 'username')
    .option('-e, --email <email>', 'email')
    .option('--json', 'Output result as JSON')
    .action(async (options) => {
        let user = null

        if (options.id) {
            user = await auth.users.findById(options.id)
        } else if (options.username) {
            user = await auth.users.findByUsername(options.username)
        } else if (options.email) {
            user = await auth.users.findByEmail(options.email)
        }

        if (!user) {
            throw new NotFound('User')
        }

        const { password: _password, ...safeUser } = user

        if (options.json) {
            console.log(JSON.stringify(safeUser))
            return
        }

        command.object(safeUser)
    })

export default command
