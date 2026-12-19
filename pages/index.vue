<script setup lang="ts">
// useState serialises the server value into the payload, so the client reuses it.
const initial = useState('clock-initial', () => Date.now())
</script>

<template>
  <main>
    <h1>Nuxt 3 hydration mismatch: bug and fix</h1>
    <h2>Broken</h2>
    <BrokenClock />
    <h2>Fixed</h2>
    <FixedClock :initial="initial" />
  </main>
</template>
