import { spawn } from 'node:child_process'

const [command, ...args] = process.argv.slice(2)

if (!command) {
  console.error('Usage: node scripts/run.mjs <command> [args...]')
  process.exit(1)
}

const env = { ...process.env }
env.NODE_OPTIONS = [env.NODE_OPTIONS, '--no-deprecation'].filter(Boolean).join(' ')

const values = {
  __PORT__: env.PORT || '3000',
  __HOST__: env.HOST || '0.0.0.0',
}

const resolvedArgs = args.map((arg) => values[arg] ?? arg)
const executable = process.platform === 'win32' ? `${command}.cmd` : command
const child = spawn(executable, resolvedArgs, {
  env,
  shell: process.platform === 'win32',
  stdio: 'inherit',
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal))
}

child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
    return
  }
  process.exit(code ?? 0)
})
