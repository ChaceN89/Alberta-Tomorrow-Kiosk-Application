/**
  File: useObjectivesVisible.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Reactively read the browser-local objective visibility preference.

  Usage:
  - Objective surfaces use this to avoid rendering when players disable guidance.

  Notes:
  - The custom event keeps simultaneously mounted objective surfaces synchronized.
 */
import { useEffect, useState } from 'react'
import { getObjectivesVisible } from './objectivePreferencesStorage'

export function useObjectivesVisible() {
  const [isVisible, setIsVisible] = useState(getObjectivesVisible)

  useEffect(() => {
    const update = () => setIsVisible(getObjectivesVisible())
    window.addEventListener('objectives-preference-change', update)
    window.addEventListener('storage', update)
    return () => {
      window.removeEventListener('objectives-preference-change', update)
      window.removeEventListener('storage', update)
    }
  }, [])

  return isVisible
}
