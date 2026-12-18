/**
  File: useQuizResultsDevTools.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Expose quiz result reset and simulated-attempt operations to development tools.

  Usage:
  - Use only from development panels that run inside QuizResultsProvider.

  Notes:
  - Kept separate from the learner hook so quiz UI exposes no reset controls.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { QuizResult, SimulatedQuizResultOptions } from '../types'

export type QuizResultsDevToolsContextValue = {
  clearQuizResults: () => Promise<boolean>
  clear: () => Promise<boolean>
  clearResult: (moduleId: string, quizId: string) => Promise<boolean>
  recordSimulatedResult: (
    moduleId: string,
    quizId: string,
    options?: SimulatedQuizResultOptions,
  ) => Promise<QuizResult>
}

export const QuizResultsDevToolsContext =
  createContext<QuizResultsDevToolsContextValue | null>(null)

export function useQuizResultsDevTools() {
  const context = useContext(QuizResultsDevToolsContext)

  if (!context) {
    throw new Error(
      'useQuizResultsDevTools must be used within a QuizResultsProvider.',
    )
  }

  return context
}
