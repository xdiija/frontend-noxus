import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

// Vitest só para os helpers puros (src/utils, src/constants); as telas são
// checadas no browser (.specs/STATE.md, ## Testing).
export default defineConfig({
    resolve: {
        alias: {
            src: fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    test: {
        include: ['test/unit/**/*.test.js'],
        environment: 'node'
    }
})
