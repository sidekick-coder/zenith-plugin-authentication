import { CliCommand } from '@sidekick-coder/zenith-kit/server'
import auth from '#server/facades/auth.ts'

const command = new CliCommand('auth:register')
    .helpGroup('auth')
    .need('hasher')
    .description('Register a new user')
    .option('-u, --username <username>', 'username')
    .option('-e, --email <email>', 'user email')
    .option('-p, --password <password>', 'user password')
    .option('--json', 'Output result as JSON')
    .action(async (options) => {
        const username = options.username
            || await command.inquirer.input({ message: 'Enter username:' })
        const email = options.email
            || await command.inquirer.input({ message: 'Enter email (optional):' })
        const password = options.password
            || await command.inquirer.password({ message: 'Enter password:' })

        let confirmedPassword = password

        if (!options.password) {
            confirmedPassword = await command.inquirer.password({ message: 'Confirm password:' })
        }

        if (password !== confirmedPassword) {
            console.log('❌ Passwords do not match')
            return
        }

        const user = await auth.create({
            username,
            email: email || undefined,
            password,
        })

        const { password: _password, ...safeUser } = user

        if (options.json) {
            console.log(JSON.stringify(safeUser))
            return
        }

        command.object(safeUser)
    })

export default command
