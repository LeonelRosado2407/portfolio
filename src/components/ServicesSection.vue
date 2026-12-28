<template>
  <section id="services" ref="sectionRef" class="px-6 md:px-12 lg:px-16 py-20 md:py-24">
    <SectionHeading :label="t('services.label')" :title="t('services.title')" />
    <ul class="grid md:grid-cols-2 gap-x-12 list-none">
      <li v-for="(key, i) in services" :key="key" class="relative py-7"
          :class="isVisible ? 'animate-fade-up' : 'opacity-0'" :style="{ animationDelay: `${i * 0.1}s` }">
        <span class="absolute top-0 left-0 w-full h-0.5 bg-ink" aria-hidden="true"
              :class="{ 'animate-draw': isVisible }" :style="{ animationDelay: `${0.3 + i * 0.15}s` }"></span>
        <h3 class="font-display font-bold text-2xl tracking-tight mb-2">{{ t(`services.items.${key}.title`) }}</h3>
        <p class="text-ink-2 leading-relaxed max-w-md">{{ t(`services.items.${key}.desc`) }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'
import { useReveal } from '../composables/useReveal'

const { t } = useI18n()
const { sectionRef, isVisible } = useReveal()
const services = ['site', 'catalog', 'search', 'custom']
</script>
