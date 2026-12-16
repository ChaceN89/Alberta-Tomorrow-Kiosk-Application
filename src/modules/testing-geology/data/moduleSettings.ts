/**
  File: moduleSettings.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the geology module's metadata and launch settings.

  Usage:
  - Combined with module content in the module definition.

  Notes:
  - Add settings here when the module gains additional configurable behavior.
 */

// Application code
import type { ModuleSettings } from '@/modules/types'
import { GeologyModuleIcon } from '@/components/icons/module-icons'
import { geologyLandscapeJournalImage } from './images'

export const geologySettings: ModuleSettings = {
  icon: GeologyModuleIcon,
  translationNamespace: 'geology',
  titleKey: 'title',
  descriptionKey: 'description',
  estimatedMinutes: 4,
  startDestination: 'activity',
  journalImage: geologyLandscapeJournalImage.src,
}
