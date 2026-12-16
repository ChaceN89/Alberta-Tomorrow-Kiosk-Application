/**
  File: useContinuableExpedition.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Find the expedition a learner can pick up again and the place they left off.

  Usage:
  - Base Camp's Continue card and the navbar expedition menu read this.

  Notes:
  - Returns null when nothing was started, the expedition was abandoned, or it is complete.
  - A saved quiz or fieldwork session that no longer exists falls back to the expedition page.
 */

// Application code
import type { ModuleDestination } from './destination'
import { visibleModules } from './registry'
import type { LearningModule } from './types'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useExpeditionSession } from '@/save-data/expedition-session'

export type ContinuableExpedition = {
  module: LearningModule
  destination: ModuleDestination
}

// Fall back to the overview when a saved destination no longer exists in the module.
function getValidDestination(
  module: LearningModule,
  destination: ModuleDestination,
): ModuleDestination {
  if (destination.type === 'quiz') {
    return module.quizzes?.some((quiz) => quiz.id === destination.quizId)
      ? destination
      : { type: 'overview' }
  }

  if (destination.type === 'fieldwork') {
    return module.fieldwork?.some(
      (entry) => entry.id === destination.fieldworkId,
    )
      ? destination
      : { type: 'overview' }
  }

  if (destination.type === 'explore' && !module.map) {
    return { type: 'overview' }
  }

  if (destination.type === 'activity' && !module.activityPage) {
    return { type: 'overview' }
  }

  return destination
}

export function useContinuableExpedition(): ContinuableExpedition | null {
  const { session } = useExpeditionSession()
  const { getExpeditionProgress } = useExpeditionProgress()
  const module = visibleModules.find(
    (entry) => entry.id === session.activeModuleId,
  )
  const saved = module ? session.destinations[module.id] : undefined

  if (!module || !saved) return null
  if (getExpeditionProgress(module).status === 'complete') return null

  return { module, destination: getValidDestination(module, saved.destination) }
}
