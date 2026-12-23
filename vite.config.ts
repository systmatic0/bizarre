import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'

function leaveOutSiteMinder(): Plugin {
  let outDir = ''
  return {
    name: 'leave-out-siteminder',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      rmSync(resolve(outDir, 'website-builder'), { recursive: true, force: true })
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    leaveOutSiteMinder(),
  ],
})
