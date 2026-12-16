/**
  File: moduleSettings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's metadata and launch settings.

  Usage:
  - Combined with module content in the module definition.

  Notes:
  - Add settings here when the module gains additional configurable behavior.
 */

// Application code
import type { ModuleSettings } from '@/modules/types'
import { FoxesModuleIcon } from '@/components/icons/module-icons'
import { foxFamilyImage } from './images'

export const testingModuleSettings: ModuleSettings = {
  icon: FoxesModuleIcon,
  translationNamespace: 'testing',
  titleKey: 'title',
  descriptionKey: 'description',
  estimatedMinutes: 10,
  journalImage: foxFamilyImage.src,
}
