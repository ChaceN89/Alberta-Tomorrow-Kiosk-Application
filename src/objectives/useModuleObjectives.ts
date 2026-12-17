/**
  File: useModuleObjectives.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Read a module's derived objective state from expedition progress.

  Usage:
  - Objective checklists and map guidance call this hook.

  Notes:
  - The result updates whenever the progress provider saves new checkpoints.
 */

// React
import { useMemo } from 'react'

// Application code
import type { LearningModule } from '@/modules/types'
import type { ModuleDestination } from '@/modules/destination'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { evaluateModuleObjectives } from './evaluateObjectives'

export function useModuleObjectives(
  module?: LearningModule,
  destination?: ModuleDestination,
) {
  const { progress } = useExpeditionProgress()

  return useMemo(
    () =>
      module
        ? evaluateModuleObjectives(module, progress[module.id], destination)
        : { items: [], current: null, completed: 0, total: 0 },
    [destination, module, progress],
  )
}
