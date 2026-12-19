// Nuxt auto-imports these in the app; expose them for plain Vitest runs.
import { ref, onMounted, onBeforeUnmount } from 'vue'
Object.assign(globalThis, { ref, onMounted, onBeforeUnmount })
