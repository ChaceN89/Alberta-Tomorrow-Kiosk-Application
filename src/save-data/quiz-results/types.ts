/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define saved quiz attempts, including the latest and best attempt for each quiz.

  Usage:
  - Shared by the quiz results provider, repository, and quiz consumers.

  Notes:
  - Modules and quizzes are identified by their stable ids.
  - questionResults maps each question id to whether the learner answered it correctly.
 */
export type QuizQuestionResults = Readonly<Record<string, boolean>>

export type QuizResult = {
  attemptNumber: number
  correct: number
  total: number
  percentage: number
  passed: boolean
  completedAt: string
  questionResults: QuizQuestionResults
}

export type QuizResultInput = {
  attemptNumber?: number
  correct: number
  total: number
  passed: boolean
  completedAt?: string
  percentage?: number
  questionResults: QuizQuestionResults
}

export type QuizLatestAndBestResults = {
  latest: QuizResult
  best: QuizResult
}

export type QuizResultsData = Record<
  string,
  Record<string, QuizLatestAndBestResults>
>

export type SimulatedQuizResultOptions = {
  correct?: number
  total?: number
  passed?: boolean
  completedAt?: string
  questionResults?: QuizQuestionResults
}
