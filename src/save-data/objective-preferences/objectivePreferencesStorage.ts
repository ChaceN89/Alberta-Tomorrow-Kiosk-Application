/**
  File: objectivePreferencesStorage.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Persist whether learner objective guidance is shown.

  Usage:
  - Profile preferences update this value and objective surfaces read it before rendering.

  Notes:
  - Objectives default to visible. Storage failures degrade to the default for the current load.
 */
const STORAGE_KEY = 'alberta-expeditions:objectives-visible'

export function getObjectivesVisible() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'false'
  } catch (error) {
    console.error('Failed to read the objective visibility preference.', error)
    return true
  }
}

export function setObjectivesVisible(isVisible: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(isVisible))
    window.dispatchEvent(new Event('objectives-preference-change'))
    return true
  } catch (error) {
    console.error('Failed to save the objective visibility preference.', error)
    return false
  }
}

export function resetObjectivesVisible() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new Event('objectives-preference-change'))
    return true
  } catch (error) {
    console.error('Failed to reset the objective visibility preference.', error)
    return false
  }
}
