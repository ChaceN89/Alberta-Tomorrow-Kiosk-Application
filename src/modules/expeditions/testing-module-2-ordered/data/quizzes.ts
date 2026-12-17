/**
  File: quizzes.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the ordered testing module's two locked quizzes.

  Usage:
  - Registered by the ordered module definition; wording lives in module.testingOrdered.json.

  Notes:
  - The gate quiz needs the activity checkpoints; the final quiz needs the fieldwork visit.
 */

// Application code
import type { QuizDefinition } from '@/module-tools/quiz-system/quizDefinition'
import {
  fieldNoteOpenedCheckpoint,
  fieldworkVisitedCheckpoint,
  finalQuizPassedCheckpoint,
  foxFamilyViewedCheckpoint,
  gateQuizPassedCheckpoint,
} from '../journal/checkpoints'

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
    { id: 'kit-name', type: 'shortAnswer' },
  ],
} as const satisfies QuizDefinition

export const orderedQuizzes = [gateQuiz, finalQuiz] as const
