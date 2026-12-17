/**
  File: quizzes.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's two quizzes: six questions across three question types.

  Usage:
  - Registered by the testing module definition; wording lives in module.testing.json under quizzes.

  Notes:
  - Basics covers multiple choice and select-all; advanced covers short typed answers.
  - Short-answer accepted answers are localized, so they are stored in the locale files.
 */

// Application code
import type { QuizDefinition } from '@/module-tools/quiz-system/quizDefinition'
import {
  advancedQuizPassedCheckpoint,
  basicsQuizPassedCheckpoint,
  activityCompletedCheckpoint,
  fieldworkTwoVisitedCheckpoint,
  fieldworkVisitedCheckpoint,
} from '../journal/checkpoints'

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
    },
    {
      id: 'den-parts',
      type: 'selectAll',
      correctOptionIds: ['entrance', 'food-chamber'],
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
    { id: 'kit-name', type: 'shortAnswer' },
    { id: 'tail-tip', type: 'shortAnswer' },
  ],
} as const satisfies QuizDefinition

export const testingQuizzes = [basicsQuiz, advancedQuiz] as const
