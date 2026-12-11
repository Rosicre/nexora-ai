import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import { join } from 'node:path'
import { readFileSync } from 'node:fs'

const host = '127.0.0.1'
let serverProcess
let baseUrl

function readDevelopmentEnv() {
  try {
    return Object.fromEntries(
      readFileSync(join(process.cwd(), '.env.development'), 'utf8')
        .split(/\r?\n/)
        .filter((line) => /^[A-Za-z_][A-Za-z0-9_]*=/.test(line))
        .map((line) => {
          const separator = line.indexOf('=')
          return [line.slice(0, separator), line.slice(separator + 1)]
        }),
    )
  } catch {
    return {}
  }
}

async function findAvailablePort() {
  const server = createServer()
  server.listen(0, host)
  await once(server, 'listening')
  const { port } = server.address()
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  )
  return port
}

beforeAll(async () => {
  const port = await findAvailablePort()
  baseUrl = `http://${host}:${port}`
  serverProcess = spawn(
    process.execPath,
    [
      join(process.cwd(), 'node_modules/next/dist/bin/next'),
      'start',
      '--hostname',
      host,
      '--port',
      String(port),
    ],
    { stdio: 'ignore', env: { ...readDevelopmentEnv(), ...process.env } },
  )

  const timeout = Date.now() + 30_000
  while (Date.now() < timeout) {
    if (serverProcess.exitCode !== null) {
      throw new Error(`O servidor Next.js encerrou com código ${serverProcess.exitCode}`)
    }
    try {
      const response = await fetch(baseUrl)
      if (response.status === 200) return
    } catch {
      // Aguarda o servidor ficar pronto.
    }
    await delay(250)
  }

  serverProcess.kill('SIGTERM')
  throw new Error('O servidor Next.js não iniciou em até 30 segundos')
}, 35_000)

afterAll(async () => {
  if (!serverProcess || serverProcess.exitCode !== null) return
  serverProcess.kill('SIGTERM')
  await Promise.race([once(serverProcess, 'exit'), delay(5_000)])
  if (serverProcess.exitCode === null) serverProcess.kill('SIGKILL')
})

describe('smoke test de produção', () => {
  it('retorna 200 na home e exibe Em Construção', async () => {
    const response = await fetch(baseUrl)
    const html = await response.text()

    expect(response.status).toBe(200)
    const constructionMessage = html.match(/<p class="construction-banner">([^<]+)<\/p>/)?.[1]

    expect(constructionMessage).toBe('Em Construção')
  })

  it('retorna 404 para um endereço inexistente', async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe`)

    expect(response.status).toBe(404)
  })

  it('consulta o PostgreSQL real na rota de status', async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`)
    const status = await response.json()

    expect(response.status).toBe(200)
    expect(Number.isNaN(Date.parse(status.currentTime))).toBe(false)
    expect(status.version).toBe('19.0')
    expect(status.maxConnections).toBeGreaterThan(0)
    expect(status.openConnections).toBeGreaterThanOrEqual(1)
  })

  it('acessa a rota de contagem do TabNews pelo servidor real', async () => {
    const response = await fetch(`${baseUrl}/api/tabnews-count`)
    const body = await response.json()

    const hasExpectedSuccess = response.status === 200 && Number.isFinite(body.total)
    const hasExpectedError = response.status === 502 && Boolean(body.error)

    expect(hasExpectedSuccess || hasExpectedError).toBe(true)
  })

  it('teste incompleto de propósito sem expect', () => {})
})
