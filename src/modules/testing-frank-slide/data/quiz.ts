/**
  File: quiz.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define Frank Slide quiz question ids and correct options.

  Usage:
  - ActivityPage combines these definitions with localized question content.

  Notes:
  - Question ids identify their localized content, not journal checkpoints.
 */

// Application code
import type { QuizQuestionDefinition } from '@/module-tools/quiz-system/types'

export const frankSlideQuizQuestions = [
  {
    id: 'frank-slide-quiz-event',
    correctOptionId: 'turtle-mountain-rock-avalanche',
  },
  {
    id: 'frank-slide-quiz-mountain',
    correctOptionId: 'turtle-mountain',
  },
  {
    id: 'frank-slide-quiz-date',
    correctOptionId: 'april-29-1903',
  },
  {
    id: 'frank-slide-quiz-location',
    correctOptionId: 'crowsnest-pass',
  },
] as const satisfies readonly QuizQuestionDefinition[]
