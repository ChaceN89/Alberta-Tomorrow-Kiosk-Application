/**
  File: quizzes.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the open quiz with two checkpoint-gated hints.

  Usage:
  - Registered by Testing Module 3.

  Notes:
  - The quiz remains open even when neither map discovery is complete.
 */
import type { QuizDefinition } from '@/module-tools/quiz-system/quizDefinition'
import swiftFoxRangeUrl from '@/assets/map-layers/testing/swift-fox-range.geojson?url'
import {
  openPoiOneVisitedCheckpoint,
  openPoiTwoVisitedCheckpoint,
  openQuizPassedCheckpoint,
} from '../journal/checkpoints'
import { openPoiImageHint, openPoiMessageHint } from './media'

export const openQuiz = {
  id: 'open-knowledge',
  titleKey: 'quiz.title',
  descriptionKey: 'quiz.description',
  passingScore: 0.67,
  passCheckpointId: openQuizPassedCheckpoint,
  questions: [
    {
      id: 'tracks',
      type: 'multipleChoice',
      correctOptionId: 'fox',
      hint: {
        requiresCheckpoints: [openPoiOneVisitedCheckpoint],
        unavailableKey: 'quiz.hints.poiOneUnavailable',
        content: { type: 'image', media: openPoiImageHint },
      },
    },
    {
      id: 'landscape',
      type: 'shortAnswer',
      hint: {
        requiresCheckpoints: [openPoiTwoVisitedCheckpoint],
        unavailableKey: 'quiz.hints.poiTwoUnavailable',
        content: { type: 'message', media: openPoiMessageHint },
      },
    },
    {
      id: 'map-location',
      type: 'mapPlacement',
      view: { center: [-113.8, 52.4], zoom: 5.5 },
      acceptedCenter: [-114.0719, 51.0447],
      acceptedRadiusMeters: 90_000,
    },
    {
      id: 'fox-range-layer',
      type: 'mapLayerSelect',
      view: { center: [-115, 54.7], zoom: 3.3 },
      maxBounds: [-122, 47.5, -108, 61.5],
      correctOptionIds: ['layer-two'],
      layers: [
        {
          id: 'layer-one',
          color: '#2563eb',
          coordinates: [
            [-119.1, 58.8],
            [-115.9, 58.9],
            [-115.1, 56.4],
            [-118.4, 56.1],
          ],
        },
        {
          id: 'layer-two',
          color: '#c2410c',
          dataUrl: swiftFoxRangeUrl,
        },
        {
          id: 'layer-three',
          color: '#7c3aed',
          coordinates: [
            [-117.8, 55.8],
            [-114.5, 55.9],
            [-114.1, 53.9],
            [-117.2, 53.7],
          ],
        },
      ],
    },
  ],
} as const satisfies QuizDefinition

export const openQuizzes = [openQuiz] as const
