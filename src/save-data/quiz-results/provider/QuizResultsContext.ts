/**
  File: QuizResultsContext.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the quiz-results state and learner-facing operations shared through React.

  Usage:
  - Provided by QuizResultsProvider and consumed through useQuizResults.

  Notes:
  - Developer reset and simulation actions intentionally live in a separate context.
 */

// React
import { createContext } from 'react'

// Application code
import type { QuizResult, QuizResultInput, QuizResultsData } from '../types'

export type QuizResultsContextValue = {
  results: QuizResultsData
  isStorageAvailable: boolean
  recordResult: (
    moduleId: string,
    quizId: string,
    input: QuizResultInput,
  ) => Promise<QuizResult>
  getLatest: (moduleId: string, quizId: string) => QuizResult | null
  getBest: (moduleId: string, quizId: string) => QuizResult | null
}

export const QuizResultsContext = createContext<QuizResultsContextValue | null>(
  null,
)
