<template>
  <section id="projects" ref="sectionRef" class="bg-surface text-on-surface px-6 md:px-12 lg:px-16 py-20 md:py-24">
    <SectionHeading on-dark :label="t('projects.label')" :title="t('projects.title')" />
    <p class="-mt-6 mb-10 text-on-surface/70">{{ t('projects.intro') }}</p>

    <div class="flex flex-col gap-6">
      <div v-for="(project, i) in featured" :key="project.id"
           :class="isVisible ? 'animate-fade-up' : 'opacity-0'"
           :style="{ animationDelay: `${i * 0.15}s` }">
        <FeaturedProject :project="project" :reverse="i % 2 === 1" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import FeaturedProject from './FeaturedProject.vue'
import SectionHeading from './SectionHeading.vue'
import { useReveal } from '../composables/useReveal'

import torqueTurbo from '../assets/img/projects/torque/turbo.jpg'
import torqueEspejo from '../assets/img/projects/torque/espejo.jpg'
import torqueVecino from '../assets/img/projects/torque/vecino.jpg'
import torquePrecision from '../assets/img/projects/torque/precision.jpg'
import torqueRuta from '../assets/img/projects/torque/ruta.jpg'
import apiarioHome from '../assets/img/projects/apiario-adonai/home.jpg'
import apiarioMiel from '../assets/img/projects/apiario-adonai/miel.jpg'
import apiarioProceso from '../assets/img/projects/apiario-adonai/proceso.jpg'
import apiarioMobile from '../assets/img/projects/apiario-adonai/mobile.jpg'
import dulceHome from '../assets/img/projects/dulce-tentacion/home.jpg'
import dulceMenu from '../assets/img/projects/dulce-tentacion/menu.jpg'
import dulceSearch from '../assets/img/projects/dulce-tentacion/mobile-busqueda.jpg'
import dulceLightbox from '../assets/img/projects/dulce-tentacion/mobile-lightbox.jpg'
import nexusHero from '../assets/img/projects/nexus/hero.jpg'
import nexusPricing from '../assets/img/projects/nexus/pricing.jpg'
import nexusDialog from '../assets/img/projects/nexus/dialog.jpg'
import nexusMobile from '../assets/img/projects/nexus/mobile.jpg'

const { t } = useI18n()
const { sectionRef, isVisible } = useReveal()

const desktop = { width: 1440, height: 900 }
const mobile = { width: 780, height: 1688 }

const featured = [
  {
    id: 'torque',
    title: 'Torque',
    wip: true,
    desc: () => t('projects.featured.torque.desc'),
    highlights: [
      () => t('projects.featured.torque.h1'),
      () => t('projects.featured.torque.h2'),
      () => t('projects.featured.torque.h3'),
    ],
    images: [
      { src: torqueTurbo, alt: () => t('projects.featured.torque.alt_turbo'), width: 1280, height: 800 },
      { src: torqueEspejo, alt: () => t('projects.featured.torque.alt_espejo'), width: 1280, height: 800 },
      { src: torqueVecino, alt: () => t('projects.featured.torque.alt_vecino'), width: 1280, height: 800 },
      { src: torquePrecision, alt: () => t('projects.featured.torque.alt_precision'), width: 1280, height: 800 },
      { src: torqueRuta, alt: () => t('projects.featured.torque.alt_ruta'), width: 1280, height: 800 },
    ],
    demo: 'https://torque.leonelrosado.dev',
  },
  {
    id: 'apiario-adonai',
    title: 'Apiario Adonai',
    tag: 'own_demo_tag',
    desc: () => t('projects.featured.apiario.desc'),
    highlights: [
      () => t('projects.featured.apiario.h1'),
      () => t('projects.featured.apiario.h2'),
      () => t('projects.featured.apiario.h3'),
    ],
    images: [
      { src: apiarioHome,    alt: () => t('projects.featured.apiario.alt_home'),    ...desktop },
      { src: apiarioMiel,    alt: () => t('projects.featured.apiario.alt_miel'),    ...desktop },
      { src: apiarioProceso, alt: () => t('projects.featured.apiario.alt_proceso'), ...desktop },
      { src: apiarioMobile,  alt: () => t('projects.featured.apiario.alt_mobile'),  ...mobile },
    ],
    demo: 'https://apiario-adonai.vercel.app',
  },
  {
    id: 'dulce-tentacion',
    title: 'Dulce Tentación',
    desc: () => t('projects.featured.dulce.desc'),
    highlights: [
      () => t('projects.featured.dulce.h1'),
      () => t('projects.featured.dulce.h2'),
      () => t('projects.featured.dulce.h3'),
    ],
    images: [
      { src: dulceHome,     alt: () => t('projects.featured.dulce.alt_home'),     ...desktop },
      { src: dulceMenu,     alt: () => t('projects.featured.dulce.alt_menu'),     ...desktop },
      { src: dulceSearch,   alt: () => t('projects.featured.dulce.alt_search'),   ...mobile },
      { src: dulceLightbox, alt: () => t('projects.featured.dulce.alt_lightbox'), ...mobile },
    ],
    demo: 'https://dulce.leonelrosado.dev',
  },
  {
    id: 'nexus',
    title: 'Nexus',
    desc: () => t('projects.featured.nexus.desc'),
    highlights: [
      () => t('projects.featured.nexus.h1'),
      () => t('projects.featured.nexus.h2'),
      () => t('projects.featured.nexus.h3'),
    ],
    images: [
      { src: nexusHero,    alt: () => t('projects.featured.nexus.alt_hero'),    ...desktop },
      { src: nexusPricing, alt: () => t('projects.featured.nexus.alt_pricing'), ...desktop },
      { src: nexusDialog,  alt: () => t('projects.featured.nexus.alt_dialog'),  ...desktop },
      { src: nexusMobile,  alt: () => t('projects.featured.nexus.alt_mobile'),  ...mobile },
    ],
    demo: 'https://nexus.leonelrosado.dev',
  },
]
</script>
