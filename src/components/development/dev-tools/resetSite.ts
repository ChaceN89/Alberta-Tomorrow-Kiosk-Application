/**
  File: resetSite.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Nov 9, 2026

  Description:
  - Clear tutorials, expeditions, and Alberta discoveries before a first-visit reload.

  Usage:
  - Called by the development tools after the user confirms a site reset.

  Notes:
  - Expedition progress is cleared through the provider's configured repository.
 */

// Application code
import { resetTutorialProgress } from '@/save-data/tutorial-progress/resetTutorialProgress'

export function resetSiteTutorialFlags() {
  resetTutorialProgress()
}

export async function resetSite(
  resetExpeditionProgress: () => Promise<void>,
  resetDiscoveries: () => Promise<boolean>,
  clearSession: () => Promise<boolean>,
) {
  if (!(await resetDiscoveries())) return false
  await resetExpeditionProgress()
  await clearSession()
  resetSiteTutorialFlags()
  window.location.assign('/base-camp')
  return true
}
