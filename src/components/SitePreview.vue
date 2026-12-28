<template>
  <div class="w-full max-w-md mx-auto">
    <label for="pv-name" class="block text-sm font-semibold text-ink mb-2">{{ t('preview.label') }}</label>
    <input id="pv-name" v-model="name" type="text" maxlength="32" autocomplete="organization"
           data-testid="preview-name" :placeholder="t(`preview.types.${type}.example`)"
           class="w-full bg-paper border-2 border-ink/20 rounded-xl px-4 py-3 text-base text-ink
                  placeholder:text-ink-3 focus:outline-none focus:border-accent transition-colors" />

    <fieldset class="mt-4">
      <legend class="text-sm font-semibold text-ink mb-2">{{ t('preview.type_label') }}</legend>
      <div class="flex flex-wrap gap-2">
        <label v-for="option in TYPES" :key="option" class="cursor-pointer">
          <input v-model="type" type="radio" name="pv-type" :value="option" class="peer sr-only" />
          <span class="block rounded-full border border-ink/20 px-4 py-1.5 text-sm text-ink-2 transition-colors
                       peer-checked:bg-ink peer-checked:border-ink peer-checked:text-paper
                       peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2">
            {{ t(`preview.types.${option}.name`) }}
          </span>
        </label>
      </div>
    </fieldset>

    <!-- Phone mockup: its colors come from the .pv-* theme, not from the page theme -->
    <div class="mt-5 mx-auto w-60 rounded-[2.25rem] bg-surface p-2.5 shadow-2xl shadow-surface/25">
      <div :class="`pv-${type}`" data-testid="preview-screen" role="img"
           :aria-label="t('preview.screen_label', { name: displayName })"
           class="h-[23rem] rounded-[1.75rem] overflow-hidden flex flex-col bg-pv-bg text-pv-ink transition-colors duration-300">
        <div class="bg-pv-brand text-pv-on-brand px-5 pt-7 pb-6">
          <p class="font-display font-extrabold text-2xl leading-none break-words line-clamp-3">{{ displayName }}</p>
          <p class="mt-3 text-xs leading-snug opacity-90">{{ t(`preview.types.${type}.headline`) }}</p>
        </div>
        <div class="flex-1 px-4 py-4 flex flex-col gap-2.5">
          <p class="text-[0.7rem] font-semibold opacity-70">{{ t('preview.hours') }}</p>
          <div v-for="n in 2" :key="n" class="flex items-center gap-3 rounded-xl border border-pv-ink/15 p-2">
            <span class="w-7 h-7 rounded-lg bg-pv-brand/20 flex-shrink-0"></span>
            <span class="text-xs font-semibold">{{ t(`preview.types.${type}.item_${n}`) }}</span>
          </div>
          <span class="mt-auto block rounded-full bg-pv-brand text-pv-on-brand text-center text-xs font-semibold py-2.5">
            {{ t('preview.contact') }}
          </span>
        </div>
      </div>
    </div>

    <a :href="link" target="_blank" rel="noopener" data-testid="preview-cta"
       class="mt-4 flex justify-center rounded-full bg-sign text-sign-ink font-semibold px-7 py-3.5
              hover:-translate-y-0.5 transition-transform">
      {{ t('preview.cta') }} →
    </a>
    <p class="mt-3 text-xs text-center text-ink-3">{{ t('preview.note') }}</p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { whatsappLink } from '../composables/useWhatsApp'

const TYPES = ['workshop', 'cafe', 'clinic', 'salon', 'shop']

const { t } = useI18n()
const name = ref('')
const type = ref('workshop')

const displayName = computed(() => name.value.trim() || t(`preview.types.${type.value}.example`))

const link = computed(() => {
  const typed = name.value.trim()
  // Without a typed name, don't send the made-up example as if it were theirs
  if (!typed) return whatsappLink(t('whatsapp.general'))
  return whatsappLink(t('whatsapp.preview', { name: typed, type: t(`preview.types.${type.value}.name`) }))
})
</script>
