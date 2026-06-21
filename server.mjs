import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const host = process.env.HOST || '0.0.0.0'
const port = Number.parseInt(process.env.PORT || '3000', 10)
const distDirectory = resolve(fileURLToPath(new URL('./src/frontend/dist/', import.meta.url)))
const assetsDirectory = resolve(distDirectory, 'assets')
const indexFile = resolve(distDirectory, 'index.html')

if (!Number.isInteger(port) || port <= 0) {
  throw new Error(`Invalid PORT value: ${process.env.PORT}`)
}

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
}

function sendFile(request, response, filePath, fileStats) {
  const extension = extname(filePath).toLowerCase()
  const isIndex = filePath === indexFile
  const isVersionedAsset = filePath.startsWith(`${assetsDirectory}${sep}`)

  response.writeHead(200, {
    'Content-Type': contentTypes[extension] || 'application/octet-stream',
    'Content-Length': fileStats.size,
    'Cache-Control': isIndex ? 'no-cache' : isVersionedAsset ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff'
  })

  if (request.method === 'HEAD') {
    response.end()
    return
  }

  createReadStream(filePath).pipe(response)
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' })
    response.end('Method Not Allowed')
    return
  }

  try {
    const requestUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`)
    const pathname = decodeURIComponent(requestUrl.pathname)
    const requestedFile = resolve(distDirectory, `.${pathname}`)
    const isInsideDist = requestedFile === distDirectory || requestedFile.startsWith(`${distDirectory}${sep}`)

    if (!isInsideDist) {
      response.writeHead(400)
      response.end('Bad Request')
      return
    }

    try {
      const requestedStats = await stat(requestedFile)
      if (requestedStats.isFile()) {
        sendFile(request, response, requestedFile, requestedStats)
        return
      }
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }

    if (extname(pathname)) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      response.end('Not Found')
      return
    }

    const indexStats = await stat(indexFile)
    sendFile(request, response, indexFile, indexStats)
  } catch (error) {
    const status = error.code === 'ENOENT' ? 503 : 500
    response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' })
    response.end(status === 503 ? 'Application build not found. Run npm run build first.' : 'Internal Server Error')
    console.error(error)
  }
})

server.listen(port, host, () => {
  console.log(`Portfolio server listening on http://${host}:${port}`)
})

process.on('SIGTERM', () => {
  server.close(() => process.exit(0))
})
