<script setup lang="ts">
// BUG: Date.now() and the visitor's time zone are read during render.
// The server renders one value, the browser renders another, and Vue logs
// "Hydration text content mismatch".
const label = new Date().toLocaleTimeString()
</script>

<template>
  <p data-test="clock">Time: {{ label }}</p>
</template>
