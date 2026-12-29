import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

// Where the site lives: "/" on its own domain, "/<repo name>" on GitHub Pages.
const base = `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`

function githubPagesFiles() {
  let outDir
  return {
    name: 'github-pages-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    // Tells the browser to refuse every connection except to this site itself.
    transformIndexHtml: () => [{
      tag: 'meta',
      attrs: {
        'http-equiv': 'Content-Security-Policy',
        content: "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; form-action 'self'; base-uri 'none'; object-src 'none'",
      },
      injectTo: 'head-prepend',
    }],
    closeBundle() {
      // Pages serves 404.html for unknown paths, which lets direct links open.
      copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'))
      writeFileSync(join(outDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({ base, plugins: [react(), githubPagesFiles()] })
