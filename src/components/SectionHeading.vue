<template>
  <header class="max-w-3xl mb-12">
    <p class="text-sm font-semibold mb-3" :class="onDark ? 'text-sign' : 'text-accent'">{{ label }}</p>
    <h2 class="font-display font-extrabold tracking-tight leading-[1.05]" style="font-size: clamp(2.1rem, 4.5vw, 3.5rem)">
      {{ title }}
    </h2>
  </header>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  title: { type: String, required: true },
  onDark: { type: Boolean, default: false },
})
</script>
