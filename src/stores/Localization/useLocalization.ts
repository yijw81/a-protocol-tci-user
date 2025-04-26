import { defineStore } from 'pinia'
import { useI18n } from 'vue-i18n'

export const useLocale = defineStore('localeStore', () => {
  const { locale } = useI18n()

  getCurrentLocalization()

  function getCurrentLocalization() {
    const settingLocale = localStorage.getItem('locale')
    if (settingLocale) {
      locale.value = settingLocale
    }
  }

  function setCurrentLocalization(localeString: string) {
    localStorage.setItem('locale', localeString)
    locale.value = localeString
  }

  return {
    locale,
    setCurrentLocalization
  }
})
