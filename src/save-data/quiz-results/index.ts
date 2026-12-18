/**
  File: index.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Export the isolated quiz-results provider, hooks, repository contract, and data types.

  Usage:
  - Import the public quiz-results API from this entry point.

  Notes:
  - The learner hook intentionally exposes only recordResult, getLatest, and getBest.
 */
export { QuizResultsProvider } from './provider/QuizResultsProvider'
export { useQuizResults } from './provider/useQuizResults'
export { useQuizResultsDevTools } from './development/useQuizResultsDevTools'
export { recordSimulatedResult } from './development/recordSimulatedResult'
export { localStorageQuizResultsRepository } from './repository/localStorageQuizResultsRepository'
export type {
  QuizResultsLoadResult,
  QuizResultsRepository,
} from './repository/QuizResultsRepository'
export type { QuizResultRecorder } from './development/recordSimulatedResult'
export type {
  QuizLatestAndBestResults,
  QuizQuestionResults,
  QuizResult,
  QuizResultInput,
  QuizResultsData,
  SimulatedQuizResultOptions,
} from './types'
