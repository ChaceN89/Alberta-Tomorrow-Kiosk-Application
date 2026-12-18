/**
  File: quizzes.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the ordered testing module's two locked quizzes.

  Usage:
  - Registered by the ordered module definition; wording lives in module.testingOrdered.json.

  Notes:
  - The gate quiz needs the activity checkpoints; the final quiz needs the fieldwork visit.
 */

// Application code
import type { QuizDefinition } from '@/module-tools/quiz-system/quizDefinition'
import swiftFoxRangeJson from '@/assets/map-layers/testing/swift-fox-range.geojson?raw'
import {
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
  finalQuizPassedCheckpoint,
  foxFamilyViewedCheckpoint,
  gateQuizPassedCheckpoint,
} from '../journal/checkpoints'
import { foxFieldMessage } from '../../testing-module-1/data/messages'
import { orderedFoxFamilyImage } from './images'

const swiftFoxRangeCoordinates = (
  JSON.parse(swiftFoxRangeJson) as {
    features: {
      geometry: { coordinates: [readonly (readonly [number, number])[]] }
    }[]
  }
).features[0]!.geometry.coordinates[0]

export const gateQuiz = {
  id: 'gate',
  titleKey: 'quizzes.gate.title',
  descriptionKey: 'quizzes.gate.description',
  passingScore: 1,
  passCheckpointId: gateQuizPassedCheckpoint,
  requiresCheckpoints: [fieldNoteOpenedCheckpoint, foxFamilyViewedCheckpoint],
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
      hint: {
        requiresCheckpoints: [fieldNoteOpenedCheckpoint],
        unavailableKey: 'quizzes.hints.readFieldNote',
        content: { type: 'message', media: foxFieldMessage },
      },
    },
    {
      id: 'fox-night',
      type: 'trueFalse',
      correctValue: true,
    },
    {
      id: 'observation-order',
      type: 'ordering',
      correctOrderIds: ['map', 'activity', 'fieldwork'],
    },
    {
      id: 'fox-match',
      type: 'matching',
      correctPairs: {
        note: 'read',
        image: 'inspect',
        quiz: 'answer',
      },
    },
  ],
} as const satisfies QuizDefinition

export const finalQuiz = {
  id: 'final',
  titleKey: 'quizzes.final.title',
  descriptionKey: 'quizzes.final.description',
  passingScore: 0.5,
  passCheckpointId: finalQuizPassedCheckpoint,
  requiresCheckpoints: [fieldworkVisitedCheckpoint],
  questions: [
    {
      id: 'den-parts',
      type: 'selectAll',
      correctOptionIds: ['entrance', 'food-chamber'],
    },
    {
      id: 'kit-name',
      type: 'shortAnswer',
      hint: {
        requiresCheckpoints: [foxFamilyViewedCheckpoint],
        unavailableKey: 'quizzes.hints.viewFamily',
        content: { type: 'image', media: orderedFoxFamilyImage },
      },
    },
    {
      id: 'den-shelter',
      type: 'trueFalse',
      correctValue: true,
    },
    {
      id: 'fieldwork-order',
      type: 'ordering',
      correctOrderIds: ['activity', 'quiz', 'fieldwork'],
    },
    {
      id: 'fox-equipment-match',
      type: 'matching',
      correctPairs: {
        map: 'location',
        viewer: 'details',
        journal: 'progress',
      },
    },
    {
      id: 'fieldwork-location',
      type: 'mapPlacement',
      view: { center: [-113.8, 52.4], zoom: 5.5 },
      acceptedCenter: [-110.9, 49.3],
      acceptedRadiusMeters: 0,
      acceptedPolygon: swiftFoxRangeCoordinates,
    },
  ],
} as const satisfies QuizDefinition

export const orderedQuizzes = [gateQuiz, finalQuiz] as const
