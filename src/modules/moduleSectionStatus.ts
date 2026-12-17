/**
  File: moduleSectionStatus.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Work out whether each expedition section is locked and how far the learner is through it.

  Usage:
  - The navbar and map expedition menus read this to show locks, X/Y counts, and checkmarks.

  Notes:
  - Explore counts map points that reach a checkpoint; activity counts its progress checkpoints.
  - Fieldwork counts finished sessions and quizzes count passed quizzes.
  - Fieldwork and quizzes are locked only when every item in them is locked.
  - The overview is never locked and has no progress.
 */

// Application code
import type { ModuleDestination } from './destination'
import { getMissingCheckpoints } from './destinationRequirements'
import type { ModuleSectionId } from './moduleSections'
import type { LearningModule } from './types'

export type ModuleSectionProgress = {
  done: number
  total: number
}

export type ModuleSectionStatus = {
  isLocked: boolean
  progress?: ModuleSectionProgress // Omitted when the section has nothing to count.
}

type IsCheckpointReached = (checkpointId: string) => boolean

function countProgress(
  checkpointIds: readonly (string | undefined)[],
  isReached: IsCheckpointReached,
): ModuleSectionProgress | undefined {
  const ids = checkpointIds.filter((id): id is string => id !== undefined)

  return ids.length === 0
    ? undefined
    : { done: ids.filter(isReached).length, total: ids.length }
}

export function getModuleSectionStatus(
  module: LearningModule,
  sectionId: ModuleSectionId,
  isReached: IsCheckpointReached,
): ModuleSectionStatus {
  const isLockedFor = (destination: ModuleDestination) =>
    getMissingCheckpoints(module, destination, isReached).length > 0

  switch (sectionId) {
    case 'overview':
      return { isLocked: false }
    case 'explore':
      return {
        isLocked: isLockedFor({ type: 'explore' }),
        progress: countProgress(
          [
            ...(module.map?.pois ?? []).map(
              (poi) => poi.poiSelectedCheckpointId,
            ),
            ...(module.map?.studyAreas ?? []).flatMap((area) =>
              (area.hotspots ?? []).map((hotspot) => hotspot.checkpointId),
            ),
            ...(module.map?.studyAreas ?? []).flatMap((area) =>
              (area.layers ?? []).flatMap((layer) => [
                layer.checkpoints?.onShow,
                layer.checkpoints?.onInspect,
              ]),
            ),
          ],
          isReached,
        ),
      }
    case 'activity':
      return {
        isLocked: isLockedFor({ type: 'activity' }),
        progress: countProgress(
          module.activityInfo?.progressCheckpoints ?? [],
          isReached,
        ),
      }
    case 'fieldwork': {
      const sessions = module.fieldwork ?? []

      return {
        isLocked:
          sessions.length > 0 &&
          sessions.every((session) =>
            isLockedFor({ type: 'fieldwork', fieldworkId: session.id }),
          ),
        progress: countProgress(
          sessions.map((session) => session.completionCheckpointId),
          isReached,
        ),
      }
    }
    case 'quizzes': {
      const quizzes = module.quizzes ?? []

      return {
        isLocked:
          quizzes.length > 0 &&
          quizzes.every((quiz) =>
            isLockedFor({ type: 'quiz', quizId: quiz.id }),
          ),
        progress: countProgress(
          quizzes.map((quiz) => quiz.passCheckpointId),
          isReached,
        ),
      }
    }
  }
}
