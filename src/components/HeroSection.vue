<template>
  <section id="home" class="lg:min-h-screen grid lg:grid-cols-[1.15fr_1fr] pt-20">
    <div class="flex flex-col justify-center px-6 md:px-12 lg:px-16 py-14 md:py-20">
      <p class="animate-fade-up text-sm font-semibold text-accent mb-5">{{ t('hero.eyebrow') }}</p>
      <h1 class="animate-fade-up delay-100 font-display font-extrabold leading-[0.98] tracking-tight mb-7"
          style="font-size: clamp(2.75rem, 7vw, 5.75rem)">
        {{ t('hero.title') }}
        <span class="sign-mark">{{ t('hero.title_mark') }}</span>
      </h1>
      <p class="animate-fade-up delay-220 text-lg text-ink-2 leading-relaxed max-w-xl mb-9">
        {{ t('hero.description') }}
      </p>
      <div class="animate-fade-up delay-350 flex flex-wrap gap-3">
        <a :href="whatsappLink(t('whatsapp.general'))" target="_blank" rel="noopener" data-testid="whatsapp-hero"
           class="inline-flex items-center rounded-full bg-accent-fill text-white font-semibold px-7 py-3.5
                  hover:bg-accent-dark transition-colors">
          {{ t('whatsapp.cta') }}
        </a>
        <a href="#projects"
           class="inline-flex items-center rounded-full border border-ink/25 text-ink font-semibold px-7 py-3.5
                  hover:border-ink transition-colors">
          {{ t('hero.btn_work') }}
        </a>
      </div>
    </div>

    <div class="animate-fade-up delay-220 flex items-center bg-paper-2 px-6 md:px-12 py-10">
      <SitePreview />
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import SitePreview from './SitePreview.vue'
import { whatsappLink } from '../composables/useWhatsApp'

const { t } = useI18n()
</script>
