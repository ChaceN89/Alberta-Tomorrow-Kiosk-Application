/**
  File: quizzes.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the testing module's two quizzes with five questions in each.

  Usage:
  - Registered by the testing module definition; wording lives in module.testing.json under quizzes.

  Notes:
  - Basics covers multiple choice and select-all; advanced covers short typed answers.
  - Short-answer accepted answers are localized, so they are stored in the locale files.
 */

// Application code
import type { QuizDefinition } from '@/module-tools/quiz-system/quizDefinition'
import swiftFoxRangeJson from '@/assets/map-layers/testing/swift-fox-range.geojson?raw'
import {
  advancedQuizPassedCheckpoint,
  basicsQuizPassedCheckpoint,
  activityCompletedCheckpoint,
  fieldworkTwoVisitedCheckpoint,
  fieldworkVisitedCheckpoint,
  fieldNoteOpenedCheckpoint,
  foxFamilyViewedCheckpoint,
} from '../journal/checkpoints'
import { foxFamilyImage } from './images'
import { foxFieldMessage } from './messages'

const swiftFoxRangeCoordinates = (
  JSON.parse(swiftFoxRangeJson) as {
    features: {
      geometry: { coordinates: [readonly (readonly [number, number])[]] }
    }[]
  }
).features[0]!.geometry.coordinates[0]

export const basicsQuiz = {
  id: 'basics',
  titleKey: 'quizzes.basics.title',
  descriptionKey: 'quizzes.basics.description',
  passingScore: 0.75,
  passCheckpointId: basicsQuizPassedCheckpoint,
  requiresCheckpoints: [
    activityCompletedCheckpoint,
    fieldworkVisitedCheckpoint,
    fieldworkTwoVisitedCheckpoint,
  ],
  questions: [
    {
      id: 'swift-fox-habitat',
      type: 'multipleChoice',
      correctOptionId: 'shortgrass-prairie',
    },
    {
      id: 'red-fox-diet',
      type: 'multipleChoice',
      correctOptionId: 'small-animals-and-plants',
    },
    {
      id: 'fox-signs',
      type: 'selectAll',
      correctOptionIds: ['tracks', 'dens', 'barks'],
      hint: {
        requiresCheckpoints: [fieldNoteOpenedCheckpoint],
        unavailableKey: 'quizzes.hints.readFieldNote',
        content: { type: 'message', media: foxFieldMessage },
      },
    },
    {
      id: 'den-parts',
      type: 'selectAll',
      correctOptionIds: ['entrance', 'food-chamber'],
    },
    {
      id: 'fox-active-time',
      type: 'trueFalse',
      correctValue: true,
    },
  ],
} as const satisfies QuizDefinition

export const advancedQuiz = {
  id: 'advanced',
  titleKey: 'quizzes.advanced.title',
  descriptionKey: 'quizzes.advanced.description',
  passingScore: 0.5,
  passCheckpointId: advancedQuizPassedCheckpoint,
  requiresCheckpoints: [
    activityCompletedCheckpoint,
    fieldworkVisitedCheckpoint,
    fieldworkTwoVisitedCheckpoint,
  ],
  questions: [
    {
      id: 'kit-name',
      type: 'shortAnswer',
      hint: {
        requiresCheckpoints: [foxFamilyViewedCheckpoint],
        unavailableKey: 'quizzes.hints.viewFamily',
        content: { type: 'image', media: foxFamilyImage },
      },
    },
    { id: 'tail-tip', type: 'shortAnswer' },
    {
      id: 'observation-order',
      type: 'ordering',
      correctOrderIds: ['look', 'record', 'share'],
    },
    {
      id: 'fox-match',
      type: 'matching',
      correctPairs: {
        tail: 'balance',
        ears: 'hearing',
        den: 'shelter',
      },
    },
    {
      id: 'swift-fox-location',
      type: 'mapPlacement',
      view: { center: [-113.5, 53.8], zoom: 5.2 },
      acceptedCenter: [-110.7, 50.2],
      acceptedRadiusMeters: 0,
      acceptedPolygon: swiftFoxRangeCoordinates,
    },
  ],
} as const satisfies QuizDefinition

export const testingQuizzes = [basicsQuiz, advancedQuiz] as const
