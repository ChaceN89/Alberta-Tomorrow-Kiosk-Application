/**
  File: useModuleObjectiveGuide.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Resolve the current localized objective guidance for one module.

  Usage:
  - Module overview and map surfaces share this hook.

  Notes:
  - The hook is derived from saved progress and module-owned translation keys.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { LearningModule } from '@/modules/types'
import type { ModuleDestination } from '@/modules/destination'
import {
  resolveObjectiveGuide,
  type ObjectiveGuide,
} from './resolveObjectiveGuide'
import { useModuleObjectives } from './useModuleObjectives'

export function useModuleObjectiveGuide(
  module?: LearningModule,
  destination?: ModuleDestination,
): ObjectiveGuide | null {
  const { i18n } = useTranslation()
  const objectives = useModuleObjectives(module, destination)
  const language = i18n.resolvedLanguage

  if (!module) return null

  return resolveObjectiveGuide(
    module,
    objectives.current,
    (key) =>
      i18n.t(key, {
        ns: module.translationNamespace,
        lng: language,
        defaultValue: key,
      }),
    destination,
  )
}
