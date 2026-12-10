/**
  File: tutorialAutoStartStorage.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Persist the browser-local preference for automatically starting tutorials.

  Usage:
  - Read or update the preference through TutorialProvider.

  Notes:
  - Automatic tutorial popups are enabled by default.
 */
const AUTO_START_STORAGE_KEY = 'alberta-expeditions:tutorial-auto-start'

export function getTutorialAutoStartEnabled(): boolean {
  try {
    const savedPreference = window.localStorage.getItem(AUTO_START_STORAGE_KEY)
    return savedPreference === null || savedPreference === 'true'
  } catch (error) {
    console.error('Failed to read the tutorial auto-start preference.', error)
    return true
  }
}

export function setTutorialAutoStartEnabled(isEnabled: boolean): boolean {
  try {
    window.localStorage.setItem(AUTO_START_STORAGE_KEY, String(isEnabled))
    return true
  } catch (error) {
    console.error('Failed to save the tutorial auto-start preference.', error)
    return false
  }
}

export function resetTutorialAutoStartPreference(): boolean {
  try {
    window.localStorage.removeItem(AUTO_START_STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Failed to reset the tutorial auto-start preference.', error)
    return false
  }
}
