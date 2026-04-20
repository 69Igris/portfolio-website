import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Production-grade Vite config.
 *
 * - `base` is read from `VITE_BASE_PATH` so the same build can ship to
 *   a subdirectory (GH Pages project site, etc.) without code changes.
 * - Manual chunk split keeps the main bundle small by pulling the heavy
 *   3D and animation libraries into isolated cacheable chunks.
 * - Sourcemaps stay on for production so errors remain debuggable.
 * - `esbuild.pure` strips `console.*` calls from production bundles
 *   while keeping `console.error` for genuine runtime failures.
 *
 * https://vite.dev/config/
 */
export default defineConfig(({ mode }) => {
  // Load env vars so we can use them in config without exposing them to
  // the client (only `VITE_` prefixed vars get inlined into the bundle).
  loadEnv(mode, process.cwd(), '')

  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      strictPort: false,
      host: true,
    },
    preview: {
      port: 4173,
      strictPort: false,
      host: true,
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
      target: 'es2020',
      cssCodeSplit: true,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined

            if (id.includes('three') || id.includes('@react-three')) {
              return 'three'
            }
            if (id.includes('gsap')) {
              return 'gsap'
            }
            if (id.includes('framer-motion') || id.includes('motion-dom')) {
              return 'motion'
            }
            if (id.includes('react-router')) {
              return 'router'
            }
            if (id.includes('react-dom') || id.includes('/react/')) {
              return 'react'
            }
            return 'vendor'
          },
          // Stable hash-based filenames give CDNs something long-lived to cache.
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash][extname]',
        },
      },
    },
    esbuild: {
      drop: mode === 'production' ? ['debugger'] : [],
      pure:
        mode === 'production'
          ? ['console.log', 'console.info', 'console.debug', 'console.trace']
          : [],
    },
  }
})
