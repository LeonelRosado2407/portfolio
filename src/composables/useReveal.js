import { onBeforeUnmount, onMounted, ref } from 'vue'

// threshold 0 + rootMargin: tall sections never reach a ratio threshold on mobile
export function useReveal() {
  const sectionRef = ref(null)
  const isVisible = ref(false)
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px -120px 0px' }
    )
    if (sectionRef.value) observer.observe(sectionRef.value)
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { sectionRef, isVisible }
}
