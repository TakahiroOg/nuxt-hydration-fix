<script setup lang="ts">
import { formatClock } from '~/utils/formatClock'

// FIX: the first render depends only on a value that is identical on the
// server and the client (passed in from useState). The live ticking clock
// starts after mount, so it can never cause a hydration mismatch.
const props = defineProps<{ initial: number }>()

const now = ref(props.initial)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  now.value = Date.now()
  timer = setInterval(() => (now.value = Date.now()), 1000)
})
onBeforeUnmount(() => timer && clearInterval(timer))
</script>

<template>
  <p data-test="clock">Time: {{ formatClock(now) }}</p>
</template>
