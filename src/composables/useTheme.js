import { ref } from 'vue'

const STORAGE_KEY = 'theme'
const THEME_COLORS = { light: '#f8f9f6', dark: '#0d1222' }

const isDark = ref(false)
let initialized = false

// localStorage can throw (Safari private mode, blocked cookies)
function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function writeStored(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // preference just won't persist
  }
}

function apply(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? THEME_COLORS.dark : THEME_COLORS.light)
}

export function useTheme() {
  // No window while pre-rendering at build time
  if (!initialized && typeof window !== 'undefined') {
    initialized = true
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const stored = readStored()
    apply(stored ? stored === 'dark' : media.matches)
    // Follow the OS only while the user hasn't picked a theme
    media.addEventListener('change', (event) => {
      if (!readStored()) apply(event.matches)
    })
  }

  const toggleTheme = () => {
    const next = !isDark.value
    apply(next)
    writeStored(next ? 'dark' : 'light')
  }

  return { isDark, toggleTheme }
}
