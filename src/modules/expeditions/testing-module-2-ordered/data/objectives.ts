/**
  File: objectives.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the ordered testing module's strictly sequential objective list.

  Usage:
  - Registered by the ordered module definition; wording lives in module.testingOrdered.json.

  Notes:
  - Each stage unlocks the next, matching the destination requirements.
  - Two map areas lead into one aggregate activity objective, then quiz and fieldwork stages.
 */

// Application code
import type { ModuleObjectives } from '@/objectives/types'
import {
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
  mapPoiNorthVisitedCheckpoint,
  mapPoiOneVisitedCheckpoint,
  mapPoiTwoVisitedCheckpoint,
  pipelinesInspectedCheckpoint,
  pipelinesShownCheckpoint,
  swiftFoxRangeInspectedCheckpoint,
  foxFamilyViewedCheckpoint,
} from '../journal/checkpoints'
import { finalQuiz, gateQuiz } from './quizzes'

export const orderedObjectives: ModuleObjectives = {
  order: 'sequential',
  items: [
    {
      id: 'explore-prairie',
      titleKey: 'objectives.explorePrairie.title',
      descriptionKey: 'objectives.explorePrairie.description',
      childOrder: 'any',
      destination: { type: 'explore', studyAreaId: 'prairie' },
      children: [
        {
          id: 'visit-prairie-one',
          titleKey: 'objectives.visitPrairieOne.title',
          condition: {
            type: 'checkpoint',
            checkpointId: mapPoiOneVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'orderedPoiOne',
            studyAreaId: 'prairie',
          },
        },
        {
          id: 'visit-prairie-two',
          titleKey: 'objectives.visitPrairieTwo.title',
          condition: {
            type: 'checkpoint',
            checkpointId: mapPoiTwoVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'orderedPoiTwo',
            studyAreaId: 'prairie',
          },
        },
        {
          id: 'inspect-swift-fox-range',
          titleKey: 'objectives.inspectSwiftFoxRange.title',
          condition: {
            type: 'checkpoint',
            checkpointId: swiftFoxRangeInspectedCheckpoint,
          },
        },
      ],
    },
    {
      id: 'explore-north',
      titleKey: 'objectives.exploreNorth.title',
      descriptionKey: 'objectives.exploreNorth.description',
      childOrder: 'any',
      destination: { type: 'explore', studyAreaId: 'north' },
      children: [
        {
          id: 'visit-north-poi',
          titleKey: 'objectives.visitNorthPoi.title',
          condition: {
            type: 'checkpoint',
            checkpointId: mapPoiNorthVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'orderedPoiNorth',
            studyAreaId: 'north',
          },
        },
        {
          id: 'show-pipelines',
          titleKey: 'objectives.showPipelines.title',
          condition: {
            type: 'checkpoint',
            checkpointId: pipelinesShownCheckpoint,
          },
          controlHint: 'layers',
        },
        {
          id: 'inspect-pipelines',
          titleKey: 'objectives.inspectPipelines.title',
          condition: {
            type: 'checkpoint',
            checkpointId: pipelinesInspectedCheckpoint,
          },
        },
      ],
    },
    {
      id: 'complete-activity',
      titleKey: 'objectives.completeActivity.title',
      descriptionKey: 'objectives.completeActivity.description',
      condition: {
        type: 'checkpoints',
        checkpointIds: [fieldNoteOpenedCheckpoint, foxFamilyViewedCheckpoint],
      },
      destination: { type: 'activity' },
    },
    {
      id: 'pass-gate',
      titleKey: 'objectives.passGate.title',
      condition: { type: 'quiz', quizId: gateQuiz.id },
      destination: { type: 'quiz', quizId: gateQuiz.id },
    },
    {
      id: 'visit-fieldwork',
      titleKey: 'objectives.visitFieldwork.title',
      descriptionKey: 'objectives.visitFieldwork.description',
      condition: {
        type: 'checkpoint',
        checkpointId: fieldworkVisitedCheckpoint,
      },
      destination: { type: 'fieldwork', fieldworkId: 'stub' },
    },
    {
      id: 'pass-final',
      titleKey: 'objectives.passFinal.title',
      condition: { type: 'quiz', quizId: finalQuiz.id },
      destination: { type: 'quiz', quizId: finalQuiz.id },
    },
  ],
}
