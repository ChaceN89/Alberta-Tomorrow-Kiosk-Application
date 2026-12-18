/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define localized quiz questions, learner answers, hints, and completed attempts.

  Usage:
  - Quiz definitions, the quiz runner, question controls, and result persistence share these types.

  Notes:
  - Correct-answer data stays in the runtime definition; saved results store correctness only.
 */

// Application code
import type {
  ImageMediaAssetDefinition,
  MessageMediaAssetDefinition,
  ModelMediaAssetDefinition,
} from '@/modules/types'

type QuizMapLayerBase = {
  id: string
  color: string
}

export type QuizMapLayerDefinition = QuizMapLayerBase &
  (
    | {
        coordinates: readonly (readonly [number, number])[]
        dataUrl?: never
      }
    | {
        dataUrl: string
        coordinates?: never
      }
  )

export type QuizHintDefinition = {
  requiresCheckpoints: readonly string[]
  unavailableKey?: string
  content:
    | { type: 'text'; textKey: string }
    | { type: 'image'; media: ImageMediaAssetDefinition }
    | { type: 'message'; media: MessageMediaAssetDefinition }
    | { type: 'model'; media: ModelMediaAssetDefinition }
}

export type QuizAnswer =
  | { type: 'multipleChoice'; optionId: string }
  | { type: 'trueFalse'; value: boolean }
  | { type: 'selectAll'; optionIds: string[] }
  | { type: 'shortAnswer'; value: string }
  | { type: 'ordering'; itemIds: string[] }
  | { type: 'matching'; pairs: Record<string, string> }
  | { type: 'mapPlacement'; coordinates: [number, number] }
  | { type: 'mapLayerSelect'; optionIds: string[] }

type QuizQuestionBase = {
  id: string
  prompt: string
  correctFeedback: string
  incorrectFeedback: string
  hint?: QuizHintDefinition
}

export type QuizQuestion =
  | (QuizQuestionBase & {
      type: 'multipleChoice'
      options: readonly { id: string; text: string }[]
      correctOptionId: string
    })
  | (QuizQuestionBase & {
      type: 'trueFalse'
      correctValue: boolean
      values: readonly boolean[]
      trueLabel?: string
      falseLabel?: string
    })
  | (QuizQuestionBase & {
      type: 'selectAll'
      options: readonly { id: string; text: string }[]
      correctOptionIds: readonly string[]
    })
  | (QuizQuestionBase & {
      type: 'shortAnswer'
      acceptedAnswers: readonly string[]
      placeholder?: string
    })
  | (QuizQuestionBase & {
      type: 'ordering'
      items: readonly { id: string; text: string }[]
      correctOrderIds: readonly string[]
    })
  | (QuizQuestionBase & {
      type: 'matching'
      leftItems: readonly { id: string; text: string }[]
      rightItems: readonly { id: string; text: string }[]
      correctPairs: Readonly<Record<string, string>>
    })
  | (QuizQuestionBase & {
      type: 'mapPlacement'
      view: {
        center: [number, number]
        zoom: number
      }
      acceptedCenter: [number, number]
      acceptedRadiusMeters: number
      acceptedPolygon?: readonly (readonly [number, number])[]
      mapLabel?: string
    })
  | (QuizQuestionBase & {
      type: 'mapLayerSelect'
      options: readonly { id: string; text: string }[]
      correctOptionIds: readonly string[]
      view: {
        center: [number, number]
        zoom: number
      }
      maxBounds: readonly [number, number, number, number]
      layers: readonly QuizMapLayerDefinition[]
      mapLabel?: string
    })

export type QuizQuestionResult = {
  questionId: string
  isCorrect: boolean
}

export type QuizAttempt = {
  questionResults: readonly QuizQuestionResult[]
  correct: number
  total: number
  percentage: number
  passed: boolean
}
