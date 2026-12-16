/**
  File: quiz.ts | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Stable question and correct-option ids for wildlife quiz questions.

  Usage:
  - HabitatQuiz combines these definitions with localized question content.

  Notes:
  - Question ids identify their localized content, not journal checkpoints.
 */

// Application code
import type { QuizQuestionDefinition } from '@/module-tools/quiz-system/types'

export const foxesQuizQuestionIds = {
  swiftFoxHabitat: 'foxes-quiz-swift-fox-habitat-answered',
  redFoxDiet: 'foxes-quiz-red-fox-diet-answered',
  redFoxSound: 'foxes-quiz-red-fox-sound-answered',
} as const

export const foxesOfAlbertaQuizQuestions = [
  {
    id: foxesQuizQuestionIds.swiftFoxHabitat,
    correctOptionId: 'shortgrass-prairie',
  },
  {
    id: foxesQuizQuestionIds.redFoxDiet,
    correctOptionId: 'small-animals-and-plants',
  },
  {
    id: foxesQuizQuestionIds.redFoxSound,
    correctOptionId: 'red-fox',
  },
] as const satisfies readonly QuizQuestionDefinition[]
