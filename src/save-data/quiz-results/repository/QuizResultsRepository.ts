/**
  File: QuizResultsRepository.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the asynchronous persistence boundary for quiz results.

  Usage:
  - Implement this interface for browser storage or a future account-backed store.

  Notes:
  - Learner-facing state remains usable when the persistence layer is unavailable.
 */

// Application code
import type { QuizResultsData } from '../types'

export type QuizResultsLoadResult = {
  results: QuizResultsData
  isAvailable: boolean
}

export interface QuizResultsRepository {
  load: () => Promise<QuizResultsLoadResult>
  save: (results: QuizResultsData) => Promise<boolean>
  clear: () => Promise<boolean>
}
