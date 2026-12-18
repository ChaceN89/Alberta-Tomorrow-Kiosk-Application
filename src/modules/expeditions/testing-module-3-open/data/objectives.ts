/**
  File: objectives.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the open-flow module's two main objective branches.

  Usage:
  - Registered by Testing Module 3.

  Notes:
  - Both the map branch and quiz branch are available in any order.
 */
import type { ModuleObjectives } from '@/objectives/types'
import {
  openPoiOneVisitedCheckpoint,
  openPoiTwoVisitedCheckpoint,
  openVideoWatchedCheckpoint,
} from '../journal/checkpoints'
import { openQuiz } from './quizzes'

export const openObjectives: ModuleObjectives = {
  order: 'any',
  items: [
    {
      id: 'find-map-discoveries',
      titleKey: 'objectives.findMap.title',
      descriptionKey: 'objectives.findMap.description',
      childOrder: 'any',
      destination: { type: 'explore', studyAreaId: 'alberta' },
      children: [
        {
          id: 'find-map-one',
          titleKey: 'objectives.findMapOne.title',
          condition: {
            type: 'checkpoint',
            checkpointId: openPoiOneVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'open-poi-one',
            studyAreaId: 'alberta',
          },
        },
        {
          id: 'find-map-two',
          titleKey: 'objectives.findMapTwo.title',
          condition: {
            type: 'checkpoint',
            checkpointId: openPoiTwoVisitedCheckpoint,
          },
          mapTarget: {
            type: 'poi',
            poiId: 'open-poi-two',
            studyAreaId: 'alberta',
          },
        },
      ],
    },
    {
      id: 'watch-activity-video',
      titleKey: 'objectives.watchVideo.title',
      descriptionKey: 'objectives.watchVideo.description',
      condition: {
        type: 'checkpoint',
        checkpointId: openVideoWatchedCheckpoint,
      },
      destination: { type: 'activity' },
    },
    {
      id: 'test-knowledge',
      titleKey: 'objectives.testKnowledge.title',
      descriptionKey: 'objectives.testKnowledge.description',
      condition: { type: 'quiz', quizId: openQuiz.id },
      destination: { type: 'quiz', quizId: openQuiz.id },
    },
  ],
}
