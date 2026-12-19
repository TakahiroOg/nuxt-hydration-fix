# Nuxt 3 hydration mismatch: bug and fix

A small, tested example of one of the most common Nuxt 3 bugs: **"Hydration text content mismatch"**.

## The bug
`components/BrokenClock.vue` reads the current time while rendering. The server renders one string,
the browser renders another, and Vue warns (and may patch the DOM incorrectly).

## The fix
`components/FixedClock.vue` renders its first frame from a value that is identical on server and client
(`useState` in `pages/index.vue`, formatted in a fixed time zone), then starts a live clock in `onMounted`.

## Tests
```bash
npm install
npm test
```
The tests render both components on the "server" with a different system time for the "client" render:
the broken one differs, the fixed one is identical.

## Other fixes for the same family of bugs
- `<ClientOnly>` for UI that only makes sense in the browser (it needs a fallback to avoid layout shift)
- `useState` / `useAsyncData` to share one server value with the client
- Fixed locale and time zone in formatting (`Intl` defaults differ between server and visitor)

Built with Nuxt 3, Vue 3, TypeScript and Vitest.
