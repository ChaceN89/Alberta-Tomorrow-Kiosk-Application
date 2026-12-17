/**
  File: destinationRequirements.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Work out which checkpoints a destination needs and which of them are still missing.

  Usage:
  - The launcher, destination pages, and the map read these to lock or open a destination.

  Notes:
  - A destination with no requirements is always open.
  - Requirements are checkpoint ids, so locks follow the same progress that completes journal entries.
 */

// Application code
import type { ModuleDestination } from './destination'
import type { LearningModule } from './types'

// List the checkpoint ids a destination needs before it opens.
export function getDestinationRequirements(
  module: LearningModule,
  destination: ModuleDestination,
): readonly string[] {
  switch (destination.type) {
    case 'explore':
      return module.requirements?.explore ?? []
    case 'activity':
      return module.requirements?.activity ?? []
    case 'quiz':
      return (
        module.quizzes?.find((quiz) => quiz.id === destination.quizId)
          ?.requiresCheckpoints ?? []
      )
    case 'fieldwork':
      return (
        module.fieldwork?.find((entry) => entry.id === destination.fieldworkId)
          ?.requiresCheckpoints ?? []
      )
    case 'overview':
      return []
  }
}

// Return the required checkpoints the learner has not reached yet.
export function getMissingCheckpoints(
  module: LearningModule,
  destination: ModuleDestination,
  isCheckpointReached: (checkpointId: string) => boolean,
): string[] {
  return getDestinationRequirements(module, destination).filter(
    (checkpointId) => !isCheckpointReached(checkpointId),
  )
}
