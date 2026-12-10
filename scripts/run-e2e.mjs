import { spawn } from 'node:child_process'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.development' })

const port = 3000
const baseUrl = `http://localhost:${port}`
let server

const run = (command, args, options = {}) =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: 'inherit',
      shell: true,
      ...options,
    })
    child.on('error', reject)
    child.on('exit', (code, signal) => resolve(code ?? (signal ? 1 : 0)))
  })

const waitForServer = async () => {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      await fetch(baseUrl)
      return
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500))
    }
  }

  throw new Error('O servidor não iniciou a tempo.')
}

try {
  if ((await run('npm', ['run', 'build'])) !== 0) process.exitCode = 1
  else {
    server = spawn('npm', ['run', 'start', '--', '-p', String(port)], {
      stdio: 'inherit',
      shell: true,
    })
    await waitForServer()
    process.exitCode = await run('npx', ['vitest', 'run'], {
      env: { ...process.env, BASE_URL: baseUrl },
    })
  }
} finally {
  if (server && !server.killed) {
    if (process.platform === 'win32') {
      await run('taskkill', ['/pid', String(server.pid), '/t', '/f'])
    } else {
      server.kill('SIGTERM')
    }
  }
}
