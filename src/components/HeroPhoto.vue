<template>
  <div class="hero-photo mx-auto w-full max-w-sm lg:max-w-lg -rotate-3">
    <div class="spin">
      <img
        :src="sticker"
        :alt="t('hero.photo_alt')"
        width="1080"
        height="985"
        fetchpriority="high"
        class="shake w-full h-auto drop-shadow-xl"
      />
    </div>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import sticker from '../assets/img/hero/sticker.webp'

const { t } = useI18n()
</script>

<style scoped>
.spin {
  animation: spin-in 1.1s 0.3s cubic-bezier(0.2, 0.8, 0.3, 1.1) both;
}

/* Starts right after the spin ends */
.shake {
  transform-origin: 50% 90%;
  animation: shake 0.9s 1.4s ease-in-out;
}

/* Hovering shakes again; the first animation is listed so it doesn't restart */
.hero-photo:hover .shake {
  animation: shake 0.9s 1.4s ease-in-out, shake-again 0.9s ease-in-out;
}

@keyframes spin-in {
  from { opacity: 0; transform: perspective(1000px) rotateY(-360deg) scale(0.6); }
  30%  { opacity: 1; }
  to   { opacity: 1; transform: perspective(1000px) rotateY(0) scale(1); }
}

@keyframes shake {
  0%, 100% { transform: rotate(0); }
  15%      { transform: rotate(-7deg); }
  30%      { transform: rotate(6deg); }
  45%      { transform: rotate(-5deg); }
  60%      { transform: rotate(4deg); }
  75%      { transform: rotate(-2deg); }
  90%      { transform: rotate(1deg); }
}

@keyframes shake-again {
  0%, 100% { transform: rotate(0); }
  15%      { transform: rotate(-7deg); }
  30%      { transform: rotate(6deg); }
  45%      { transform: rotate(-5deg); }
  60%      { transform: rotate(4deg); }
  75%      { transform: rotate(-2deg); }
  90%      { transform: rotate(1deg); }
}
</style>
