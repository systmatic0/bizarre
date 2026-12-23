import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// The live site leaves out the Website Builder case study (see Home.tsx), so the build
// leaves out its files too.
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

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    leaveOutSiteMinder(),
  ],
})
