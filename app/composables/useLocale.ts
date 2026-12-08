import en from '~/locales/en'
import hr from '~/locales/hr'

export type LocaleCode = 'en' | 'hr'

const messages = { en, hr } as const

export function useLocale() {
  const locale = useState<LocaleCode>('locale', () => 'en')

  const t = computed(() => messages[locale.value])

  function setLocale(next: LocaleCode) {
    locale.value = next
    if (import.meta.client) {
      localStorage.setItem('locale', next)
      document.documentElement.lang = next === 'hr' ? 'hr' : 'en'
    }
  }

  function toggleLocale() {
    setLocale(locale.value === 'en' ? 'hr' : 'en')
  }

  onMounted(() => {
    const saved = localStorage.getItem('locale')
    if (saved === 'en' || saved === 'hr') {
      setLocale(saved)
    }
    else {
      document.documentElement.lang = locale.value === 'hr' ? 'hr' : 'en'
    }
  })

  return {
    locale,
    t,
    setLocale,
    toggleLocale,
  }
}
