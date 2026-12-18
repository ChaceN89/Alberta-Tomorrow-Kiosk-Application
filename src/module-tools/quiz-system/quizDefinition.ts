/**
  File: quizDefinition.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define module-owned quiz questions, checkpoint gates, hints, and passing rules.

  Usage:
  - Modules list quizzes; localized learner copy stays in each module locale.

  Notes:
  - Correct locations for map questions are never written into saved quiz results.
 */

// Application code
import type { QuizHintDefinition, QuizMapLayerDefinition } from './types'

type QuestionSetupBase = {
  id: string
  hint?: QuizHintDefinition
}

export type QuizQuestionSetup =
  | (QuestionSetupBase & {
      type: 'multipleChoice'
      correctOptionId: string
    })
  | (QuestionSetupBase & { type: 'trueFalse'; correctValue: boolean })
  | (QuestionSetupBase & {
      type: 'selectAll'
      correctOptionIds: readonly string[]
    })
  | (QuestionSetupBase & { type: 'shortAnswer' })
  | (QuestionSetupBase & {
      type: 'ordering'
      correctOrderIds: readonly string[]
    })
  | (QuestionSetupBase & {
      type: 'matching'
      correctPairs: Readonly<Record<string, string>>
    })
  | (QuestionSetupBase & {
      type: 'mapPlacement'
      view: { center: [number, number]; zoom: number }
      acceptedCenter: [number, number]
      acceptedRadiusMeters: number
      acceptedPolygon?: readonly (readonly [number, number])[]
    })
  | (QuestionSetupBase & {
      type: 'mapLayerSelect'
      view: { center: [number, number]; zoom: number }
      maxBounds: readonly [number, number, number, number]
      layers: readonly QuizMapLayerDefinition[]
      correctOptionIds: readonly string[]
    })

export type QuizDefinition = {
  id: string
  titleKey: string
  descriptionKey?: string
  passingScore: number
  passCheckpointId: string
  requiresCheckpoints?: readonly string[]
  questions: readonly QuizQuestionSetup[]
}
