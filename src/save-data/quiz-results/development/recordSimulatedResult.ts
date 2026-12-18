/**
  File: recordSimulatedResult.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Build and record a safe simulated quiz attempt for development tooling.

  Usage:
  - QuizResultsProvider supplies its learner record operation to this helper.

  Notes:
  - Counts are normalized before use and missing per-question data is synthesized.
 */

// Application code
import type {
  QuizResult,
  QuizResultInput,
  SimulatedQuizResultOptions,
} from '../types'

export type QuizResultRecorder = (
  moduleId: string,
  quizId: string,
  input: QuizResultInput,
) => Promise<QuizResult>

function positiveInteger(value: number | undefined, fallback: number) {
  return Number.isInteger(value) && (value as number) >= 0
    ? (value as number)
    : fallback
}

export function recordSimulatedResult(
  recordResult: QuizResultRecorder,
  moduleId: string,
  quizId: string,
  options: SimulatedQuizResultOptions = {},
) {
  const total = Math.max(1, positiveInteger(options.total, 5))
  const correct = Math.min(total, positiveInteger(options.correct, total))
  const questionResults =
    options.questionResults ??
    Object.fromEntries(
      Array.from({ length: total }, (_, index) => [
        `question-${index + 1}`,
        index < correct,
      ]),
    )

  return recordResult(moduleId, quizId, {
    correct,
    total,
    passed: options.passed ?? correct / total >= 0.6,
    completedAt: options.completedAt,
    questionResults,
  })
}
