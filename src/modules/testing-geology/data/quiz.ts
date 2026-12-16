/**
  File: quiz.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Stable question and correct-option ids for geology quiz questions.

  Usage:
  - ActivityPage combines these definitions with localized question content.

  Notes:
  - Question ids identify their localized content, not journal checkpoints.
 */

// Application code
import type { QuizQuestionDefinition } from '@/module-tools/quiz-system/types'

export const geologyQuizQuestions = [
  {
    id: 'geology-quiz-badlands-question-answered',
    correctOptionId: 'red-deer-river-valley',
  },
  {
    id: 'geology-quiz-glacial-boulder-question-answered',
    correctOptionId: 'glacial-ice',
  },
  {
    id: 'geology-quiz-oil-sands-question-answered',
    correctOptionId: 'northern-alberta',
  },
] as const satisfies readonly QuizQuestionDefinition[]
