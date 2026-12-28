<template>
  <section id="about" ref="sectionRef" class="px-6 md:px-12 lg:px-16 py-20 md:py-24">
    <div :class="isVisible ? 'animate-fade-up' : 'opacity-0'">
      <SectionHeading :label="t('about.label')" :title="t('about.title')" />
      <div class="grid lg:grid-cols-[2fr_1fr] gap-10 lg:gap-20">
        <div class="max-w-2xl space-y-4 text-lg text-ink-2 leading-relaxed">
          <p>{{ t('about.bio_1') }}</p>
          <p>{{ t('about.bio_2') }}</p>
        </div>
        <ul class="list-none self-start">
          <li v-for="key in facts" :key="key" class="border-t border-ink/15 py-4 font-semibold">
            {{ t(`about.facts.${key}`) }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SectionHeading from './SectionHeading.vue'
import { useReveal } from '../composables/useReveal'

const { t } = useI18n()
const { sectionRef, isVisible } = useReveal()
const facts = ['base', 'reply', 'lang']
</script>
