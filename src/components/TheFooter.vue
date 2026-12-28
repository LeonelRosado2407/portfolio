<template>
  <footer class="bg-surface text-on-surface flex flex-col md:flex-row gap-4 justify-between items-center px-6 md:px-12 lg:px-16 py-8">
    <span class="font-display font-extrabold text-lg tracking-tight">
      Leonel<span class="text-sign">.</span>
    </span>
    <p class="text-xs text-on-surface/60 text-center">{{ t('footer.copyright', { year }) }}</p>
    <p class="text-xs text-on-surface/60 text-center">
      {{ t('footer.recruiters') }}
      <a :href="cvHref" download data-testid="cv-footer" class="underline underline-offset-4 hover:text-on-surface">{{ t('footer.cv') }}</a>
      · <a href="https://www.linkedin.com/in/no%C3%A9-leonel-rosado-quintal-20a701263" target="_blank" rel="noopener" class="underline underline-offset-4 hover:text-on-surface">LinkedIn</a>
      · <a href="https://github.com/LeonelRosado2407" target="_blank" rel="noopener" class="underline underline-offset-4 hover:text-on-surface">GitHub</a>
    </p>
  </footer>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useCvLink } from '../composables/useCvLink'

const { t } = useI18n()
const cvHref = useCvLink()
const year = new Date().getFullYear()
</script>
