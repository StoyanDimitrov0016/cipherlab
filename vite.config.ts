import { cloudflare } from '@cloudflare/vite-plugin'
import babel from '@rolldown/plugin-babel'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tailwindcss(),
    // Pages are rendered once at build time and served as static assets. Several
    // chapters run real cryptography while rendering, which would exceed the
    // per-request CPU limit of a Worker, and nothing here depends on the visitor.
    tanstackStart({ prerender: { enabled: true, crawlLinks: true, failOnError: true } }),
    viteReact(),
    // React Compiler memoizes automatically: no useMemo/useCallback/memo in app code.
    babel({ presets: [reactCompilerPreset()] }),
  ],
})
