/**
  File: moduleSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the ordered testing module's metadata and launch settings.

  Usage:
  - Combined with module content in the module definition.

  Notes:
  - Add settings here when the module gains additional configurable behavior.
 */

// Application code
import type { ModuleSettings } from '@/modules/types'
import { StepsModuleIcon } from '@/components/icons/module-icons'
import orderedJournalImage from '@/assets/devAssets/images/fox-tracks.png'

export const orderedModuleSettings: ModuleSettings = {
  icon: StepsModuleIcon,
  translationNamespace: 'testingOrdered',
  titleKey: 'title',
  descriptionKey: 'description',
  estimatedMinutes: 5,
  journalImage: orderedJournalImage,
}
