/**
  File: checkpoints.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Name every checkpoint the ordered testing module accepts.

  Usage:
  - Entries, quizzes, objectives, media, and unlock requirements import these ids.

  Notes:
  - Ids are unique to this module even though the sample media is shared with testing module 1.
  - The chain: the open activity unlocks the gate quiz, which unlocks fieldwork, which unlocks the final quiz.
 */

// Application code
import type { ModuleCheckpointAction } from '@/modules/types'

// Reached by selecting a point on the module map; no journal entry requires them.
export const mapPoiOneVisitedCheckpoint = 'ordered-map-poi-one-visited'
export const mapPoiTwoVisitedCheckpoint = 'ordered-map-poi-two-visited'
export const mapPoiNorthVisitedCheckpoint = 'ordered-map-poi-north-visited'
export const swiftFoxRangeInspectedCheckpoint =
  'ordered-swift-fox-range-inspected'
export const pipelinesShownCheckpoint = 'ordered-pipelines-shown'
export const pipelinesInspectedCheckpoint = 'ordered-pipelines-inspected'

export const fieldNoteOpenedCheckpoint = 'ordered-field-note-opened'
export const foxFamilyViewedCheckpoint = 'ordered-fox-family-viewed'
export const foxFamilyCubOneCheckpoint = 'ordered-fox-family-cub-one'
export const foxFamilyCubTwoCheckpoint = 'ordered-fox-family-cub-two'
export const gateQuizPassedCheckpoint = 'ordered-gate-quiz-passed'
export const fieldworkVisitedCheckpoint = 'ordered-fieldwork-visited'
export const finalQuizPassedCheckpoint = 'ordered-final-quiz-passed'

export const orderedCheckpointActions = {
  [mapPoiOneVisitedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.visitFirstPoint',
  },
  [mapPoiTwoVisitedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.visitSecondPoint',
  },
  [mapPoiNorthVisitedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.visitNorthernPoint',
  },
  [swiftFoxRangeInspectedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.inspectSwiftFoxRange',
  },
  [pipelinesShownCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.showPipelines',
  },
  [pipelinesInspectedCheckpoint]: {
    section: 'map',
    instructionKey: 'checkpointActions.inspectPipelines',
  },
  [fieldNoteOpenedCheckpoint]: {
    section: 'activity',
    instructionKey: 'checkpointActions.readFieldNote',
  },
  [foxFamilyViewedCheckpoint]: {
    section: 'activity',
    instructionKey: 'checkpointActions.inspectFoxFamily',
  },
  [gateQuizPassedCheckpoint]: {
    section: 'quiz',
    instructionKey: 'checkpointActions.passGateQuiz',
  },
  [fieldworkVisitedCheckpoint]: {
    section: 'fieldwork',
    instructionKey: 'checkpointActions.completeFieldwork',
  },
} satisfies Readonly<Record<string, ModuleCheckpointAction>>

export const orderedCheckpoints = [
  mapPoiOneVisitedCheckpoint,
  mapPoiTwoVisitedCheckpoint,
  mapPoiNorthVisitedCheckpoint,
  swiftFoxRangeInspectedCheckpoint,
  pipelinesShownCheckpoint,
  pipelinesInspectedCheckpoint,
  fieldNoteOpenedCheckpoint,
  foxFamilyViewedCheckpoint,
  foxFamilyCubOneCheckpoint,
  foxFamilyCubTwoCheckpoint,
  gateQuizPassedCheckpoint,
  fieldworkVisitedCheckpoint,
  finalQuizPassedCheckpoint,
] as const
