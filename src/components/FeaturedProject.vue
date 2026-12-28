<template>
  <article ref="sectionRef" :data-testid="`featured-${project.id}`"
           :class="isVisible ? (reverse ? 'animate-in-right' : 'animate-in-left') : 'opacity-0'"
           class="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-12 items-center bg-surface-2 rounded-3xl p-5 md:p-10">
    <!-- Gallery -->
    <div class="min-w-0" :class="{ 'lg:order-2': reverse }">
      <div class="aspect-[16/10] overflow-hidden rounded-xl bg-surface-3 border border-on-surface/10">
        <img :src="active.src" :alt="active.alt()" :width="active.width" :height="active.height"
             loading="lazy" decoding="async"
             data-testid="featured-main-image"
             class="w-full h-full object-contain" />
      </div>
      <div class="flex flex-wrap gap-2 mt-3">
        <button v-for="(image, i) in project.images" :key="image.src" type="button"
                class="w-14 h-10 sm:w-20 sm:h-14 overflow-hidden rounded-md border-2 bg-surface-3 transition-colors"
                :class="i === activeIndex ? 'border-sign' : 'border-on-surface/15 hover:border-on-surface/40'"
                :aria-label="t('projects.featured.thumb_label', { n: i + 1 })"
                :aria-pressed="i === activeIndex"
                @click="activeIndex = i">
          <img :src="image.src" alt="" loading="lazy" decoding="async" class="w-full h-full object-cover object-top" />
        </button>
      </div>
    </div>

    <!-- Content -->
    <div>
      <span class="inline-block text-xs font-semibold rounded-full px-3 py-1 mb-5"
            :class="project.wip ? 'bg-sign text-sign-ink' : 'border border-on-surface/30 text-on-surface/80'">
        {{ t(project.wip ? 'projects.featured.wip' : `projects.featured.${project.tag ?? 'demo_tag'}`) }}
      </span>
      <h3 class="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-3">{{ project.title }}</h3>
      <p class="text-on-surface/80 leading-relaxed mb-6">{{ project.desc() }}</p>
      <ul class="flex flex-col gap-2.5 mb-8 list-none">
        <li v-for="(highlight, i) in project.highlights" :key="i"
            class="flex gap-3 text-sm text-on-surface/80 leading-relaxed">
          <span class="mt-2 w-1.5 h-1.5 rounded-full bg-sign flex-shrink-0" aria-hidden="true"></span>
          {{ highlight() }}
        </li>
      </ul>
      <a :href="project.demo" target="_blank" rel="noopener"
         class="inline-flex items-center gap-2 rounded-full bg-on-surface text-surface text-sm font-semibold
                px-7 py-3 hover:bg-sign hover:text-sign-ink transition-colors">
        {{ t(project.wip ? 'projects.featured.btn_progress' : 'projects.featured.btn_demo') }} ↗
      </a>
    </div>
  </article>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReveal } from '../composables/useReveal'

const props = defineProps({
  project: { type: Object, required: true },
  reverse: { type: Boolean, default: false },
})

const { t } = useI18n()
const { sectionRef, isVisible } = useReveal()
const activeIndex = ref(0)
const active = computed(() => props.project.images[activeIndex.value])
</script>
