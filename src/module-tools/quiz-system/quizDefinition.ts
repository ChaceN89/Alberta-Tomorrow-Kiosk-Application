/**
  File: quizDefinition.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the quiz data a module supplies: ids, correct answers, and the pass checkpoint.

  Usage:
  - Modules list quizzes; question wording and option text come from module locales.

  Notes:
  - Add a question type by adding one member to QuizQuestionSetup.
  - Short-answer accepted answers are localized, so they live in the locale file.
  - Passing a quiz reaches its passCheckpointId; scores are saved separately per quiz.
 */

export type QuizQuestionSetup =
  | { id: string; type: 'multipleChoice'; correctOptionId: string }
  | { id: string; type: 'selectAll'; correctOptionIds: readonly string[] }
  | { id: string; type: 'shortAnswer' }

export type QuizDefinition = {
  id: string
  titleKey: string
  descriptionKey?: string
  passingScore: number // Fraction of questions answered correctly, from 0 to 1.
  passCheckpointId: string // Checkpoint reached once the quiz is passed.
  requiresCheckpoints?: readonly string[] // Checkpoints that must be reached before the quiz opens.
  questions: readonly QuizQuestionSetup[]
}
