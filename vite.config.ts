import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import type { IncomingMessage, ServerResponse } from 'http'
import { handleContactSubmission } from './src/lib/contactServer'

function contactApiPlugin() {
  return {
    name: 'contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req: IncomingMessage, res: ServerResponse) => {
        if (!req.method || req.method === 'GET') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Method not allowed.' }))
          return
        }

        const chunks: Buffer[] = []
        for await (const chunk of req) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
        }

        let body: Record<string, unknown> = {}
        if (chunks.length > 0) {
          try {
            body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>
          } catch {
            body = {}
          }
        }

        const response = {
          status(code: number) {
            res.statusCode = code
            return this
          },
          json(payload: Record<string, unknown>) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(payload))
          },
        }

        await handleContactSubmission(
          {
            method: req.method,
            body,
            headers: Object.fromEntries(Object.entries(req.headers).filter(([, value]) => typeof value === 'string') as [string, string][]),
          },
          response,
          {
            env: {
              ...process.env,
              NODE_ENV: 'development',
            },
          },
        )
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), contactApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
