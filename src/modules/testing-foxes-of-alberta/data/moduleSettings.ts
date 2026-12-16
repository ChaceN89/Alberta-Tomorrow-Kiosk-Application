/**
  File: moduleSettings.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the wildlife module's metadata and launch settings.

  Usage:
  - Combined with module content in the module definition.

  Notes:
  - Add settings here when the module gains additional configurable behavior.
 */

// Application code
import type { ModuleSettings } from '@/modules/types'
import { FoxesModuleIcon } from '@/components/icons/module-icons'
import { foxFamilyImage } from './images'

export const foxesOfAlbertaSettings: ModuleSettings = {
  icon: FoxesModuleIcon,
  translationNamespace: 'wildlifeFinder',
  titleKey: 'title',
  descriptionKey: 'description',
  estimatedMinutes: 5,
  startDestination: 'activity',
  journalImage: foxFamilyImage.src,
}
