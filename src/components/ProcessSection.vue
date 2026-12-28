<template>
  <section id="process" ref="sectionRef" class="bg-paper-2 px-6 md:px-12 lg:px-16 py-20 md:py-24">
    <SectionHeading :label="t('process.label')" :title="t('process.title')" />
    <ol class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 list-none">
      <li v-for="(key, i) in steps" :key="key"
          :class="isVisible ? 'animate-fade-up' : 'opacity-0'" :style="{ animationDelay: `${i * 0.15}s` }">
        <span class="flex items-center justify-center w-11 h-11 rounded-full bg-sign text-sign-ink
                     font-display font-extrabold text-lg mb-5" aria-hidden="true">{{ i + 1 }}</span>
        <h3 class="font-display font-bold text-xl tracking-tight mb-2">{{ t(`process.steps.${key}.title`) }}</h3>
        <p class="text-sm text-ink-2 leading-relaxed">{{ t(`process.steps.${key}.desc`) }}</p>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'
import { useReveal } from '../composables/useReveal'

const { t } = useI18n()
const { sectionRef, isVisible } = useReveal()
const steps = ['talk', 'design', 'build', 'launch']
</script>
