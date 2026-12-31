import type { HtmlTagDescriptor, Plugin, ResolvedConfig } from 'vite-plus'
import { readFile, readdir } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import path from 'node:path'

const hashLength = 12
const registration = `navigator.serviceWorker?.register('/sw.js')`

function serviceWorkerSource(version: string, urls: readonly string[]): string {
  return `const cacheName = 'trameset-${version}'
const urls = ${JSON.stringify(urls)}

self.addEventListener('install', (event) => {
  self.skipWaiting()
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(urls)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.slice(0, -2).map((name) => caches.delete(name))),
    ),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event

  const { origin, pathname } = new URL(request.url)

  if (request.method !== 'GET' || origin !== self.location.origin) {
    return
  }

  if (pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request, { ignoreVary: true }).then((cached) => cached ?? fetch(request)),
    )
    return
  }

  const wanted = request.mode === 'navigate' ? '/' : request
  event.respondWith(fetch(request).catch(() => caches.match(wanted, { cacheName, ignoreVary: true })))
})
`
}

async function cacheVersion(files: readonly string[], contents: string): Promise<string> {
  const hash = createHash('sha256').update(contents)
  const fileContents = await Promise.all(
    files.map(async (file) => {
      const content = await readFile(file)
      return content
    }),
  )

  for (const content of fileContents) {
    hash.update(content)
  }

  return hash.digest('hex').slice(0, hashLength)
}

function offlinePlugin(): Plugin {
  let publicDirectory = ''

  return {
    apply: 'build',
    configResolved(config: ResolvedConfig): void {
      publicDirectory = config.publicDir
    },
    enforce: 'post',
    async generateBundle(_options, bundle): Promise<void> {
      const publicFiles = await readdir(publicDirectory)
      const builtFiles = Object.keys(bundle).filter((file) => file !== 'index.html')
      const index = bundle['index.html']
      const version = await cacheVersion(
        publicFiles.map((file) => path.join(publicDirectory, file)),
        JSON.stringify([builtFiles, index?.type === 'asset' ? String(index.source) : '']),
      )
      const urls = ['/', ...[...builtFiles, ...publicFiles].map((file) => `/${file}`)]

      this.emitFile({
        fileName: 'sw.js',
        source: serviceWorkerSource(version, urls),
        type: 'asset',
      })
    },
    name: 'trameset:offline',
    transformIndexHtml(): HtmlTagDescriptor[] {
      return [{ children: registration, injectTo: 'body', tag: 'script' }]
    },
  }
}

export { offlinePlugin }
