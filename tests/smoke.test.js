import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { spawn } from 'node:child_process'
import { createServer } from 'node:net'
import { once } from 'node:events'
import { setTimeout as delay } from 'node:timers/promises'
import { join } from 'node:path'

const host = '127.0.0.1'
let serverProcess
let baseUrl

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
    { stdio: 'ignore' },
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
})
