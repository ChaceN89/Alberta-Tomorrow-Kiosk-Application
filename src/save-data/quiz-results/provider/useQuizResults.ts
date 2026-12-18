/**
  File: useQuizResults.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Read the learner-facing quiz results context.

  Usage:
  - Call inside QuizResultsProvider to record attempts and read latest or best results.

  Notes:
  - A descriptive error prevents quiz flows from silently running without a provider.
 */

// React
import { useContext } from 'react'

// Application code
import { QuizResultsContext } from './QuizResultsContext'

export function useQuizResults() {
  const context = useContext(QuizResultsContext)

  if (!context) {
    throw new Error('useQuizResults must be used within a QuizResultsProvider.')
  }

  return context
}
