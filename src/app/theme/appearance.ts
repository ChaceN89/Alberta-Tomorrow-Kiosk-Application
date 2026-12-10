/**
  File: appearance.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Persist and apply the learner's browser-level dark-mode preference.

  Usage:
  - App startup reads the preference; profile settings update it.

  Notes:
  - A future account preference can replace this local storage adapter.
 */
const DARK_MODE_STORAGE_KEY = 'alberta-expeditions:dark-mode'

export function getSavedDarkMode(): boolean {
  try {
    return window.localStorage.getItem(DARK_MODE_STORAGE_KEY) === 'true'
  } catch (error) {
    console.error('Failed to read the dark-mode preference.', error)
    return false
  }
}

export function applySavedDarkMode(): void {
  document.documentElement.classList.toggle('dark', getSavedDarkMode())
}

export function setDarkMode(isDarkMode: boolean): boolean {
  document.documentElement.classList.toggle('dark', isDarkMode)

  try {
    window.localStorage.setItem(DARK_MODE_STORAGE_KEY, String(isDarkMode))
    return true
  } catch (error) {
    console.error('Failed to save the dark-mode preference.', error)
    return false
  }
}
