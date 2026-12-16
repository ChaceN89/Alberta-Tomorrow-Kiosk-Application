/**
  File: languagePreference.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Persist the learner's browser-level language preference.

  Usage:
  - i18n startup reads the saved language; profile preferences update it.

  Notes:
  - A future account preference can replace this local storage adapter.
  - Unknown or unreadable values fall back to English.
 */
const LANGUAGE_STORAGE_KEY = 'alberta-expeditions:language'

export const supportedLanguages = ['en', 'fr'] as const
export type SupportedLanguage = (typeof supportedLanguages)[number]

export function isSupportedLanguage(
  value: unknown,
): value is SupportedLanguage {
  return supportedLanguages.some((language) => language === value)
}

export function getSavedLanguage(): SupportedLanguage {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    return isSupportedLanguage(saved) ? saved : 'en'
  } catch (error) {
    console.error('Failed to read the language preference.', error)
    return 'en'
  }
}

// Remember the choice; the caller switches the live language.
export function saveLanguage(language: SupportedLanguage): boolean {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    return true
  } catch (error) {
    console.error('Failed to save the language preference.', error)
    return false
  }
}
