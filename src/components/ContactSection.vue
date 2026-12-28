<template>
  <section id="contact" class="border-t border-ink/10 bg-paper-2 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start px-6 md:px-12 lg:px-16 py-20 md:py-24">
    <div>
      <SectionHeading :label="t('contact.label')" :title="t('contact.title')" />
      <p class="-mt-6 text-lg text-ink-2 leading-relaxed mb-8">{{ t('contact.description') }}</p>
      <a :href="whatsappLink(t('whatsapp.general'))" target="_blank" rel="noopener" data-testid="whatsapp-contact"
         class="inline-flex items-center rounded-full bg-accent-fill text-white font-semibold px-7 py-3.5 mb-10
                hover:bg-accent-dark transition-colors">
        {{ t('whatsapp.cta') }}
      </a>

      <dl class="flex flex-col gap-4">
        <div>
          <dt class="text-sm text-ink-3">{{ t('whatsapp.short') }}</dt>
          <dd class="font-semibold">{{ WHATSAPP_DISPLAY }}</dd>
        </div>
        <div>
          <dt class="text-sm text-ink-3">{{ t('contact.items.email') }}</dt>
          <dd class="font-semibold break-words">
            <a :href="`mailto:${EMAIL}`" class="hover:text-accent transition-colors">{{ EMAIL }}</a>
          </dd>
        </div>
        <div>
          <dt class="text-sm text-ink-3">{{ t('contact.items.location') }}</dt>
          <dd class="font-semibold">{{ t('contact.items.location_value') }}</dd>
        </div>
      </dl>
    </div>

    <div class="bg-paper border border-ink/10 rounded-3xl p-6 md:p-8">
      <ContactForm />
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import ContactForm from './ContactForm.vue'
import SectionHeading from './SectionHeading.vue'
import { WHATSAPP_DISPLAY, whatsappLink } from '../composables/useWhatsApp'

const { t } = useI18n()
const EMAIL = 'leonelrosado2407@gmail.com'
</script>
