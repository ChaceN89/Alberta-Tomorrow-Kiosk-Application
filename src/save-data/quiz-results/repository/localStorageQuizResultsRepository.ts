/**
  File: localStorageQuizResultsRepository.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Persist validated, versioned quiz results in browser localStorage.

  Usage:
  - The quiz results provider uses this repository by default.

  Notes:
  - Malformed entries are skipped without discarding valid neighboring quiz results.
  - A version change intentionally starts a new storage shape rather than guessing a migration.
 */

// Application code
import type {
  QuizLatestAndBestResults,
  QuizQuestionResults,
  QuizResult,
  QuizResultsData,
} from '../types'
import type {
  QuizResultsLoadResult,
  QuizResultsRepository,
} from './QuizResultsRepository'

const STORAGE_KEY = 'alberta-tomorrow:quiz-results'
const STORAGE_VERSION = 1

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseQuestionResults(value: unknown): QuizQuestionResults {
  if (!isRecord(value)) return {}

  return Object.fromEntries(
    Object.entries(value).filter(
      (entry): entry is [string, boolean] => typeof entry[1] === 'boolean',
    ),
  )
}

function parseResult(value: unknown): QuizResult | null {
  if (!isRecord(value)) return null
  if (
    !Number.isInteger(value.attemptNumber) ||
    (value.attemptNumber as number) < 1 ||
    !Number.isInteger(value.correct) ||
    (value.correct as number) < 0 ||
    !Number.isInteger(value.total) ||
    (value.total as number) < 0 ||
    (value.correct as number) > (value.total as number) ||
    typeof value.passed !== 'boolean' ||
    typeof value.completedAt !== 'string' ||
    Number.isNaN(Date.parse(value.completedAt))
  ) {
    return null
  }

  const correct = value.correct as number
  const total = value.total as number
  const calculatedPercentage = total === 0 ? 0 : (correct / total) * 100

  return {
    attemptNumber: value.attemptNumber as number,
    correct,
    total,
    percentage: calculatedPercentage,
    passed: value.passed,
    completedAt: value.completedAt,
    questionResults: parseQuestionResults(value.questionResults),
  }
}

function parseLatestAndBest(value: unknown): QuizLatestAndBestResults | null {
  if (!isRecord(value)) return null

  const latest = parseResult(value.latest)
  const best = parseResult(value.best)

  if (latest && best) return { latest, best }
  if (latest) return { latest, best: latest }
  if (best) return { latest: best, best }
  return null
}

function parseQuizResults(raw: string): QuizResultsData {
  let parsed: unknown

  try {
    parsed = JSON.parse(raw)
  } catch {
    return {}
  }

  if (
    !isRecord(parsed) ||
    parsed.version !== STORAGE_VERSION ||
    !isRecord(parsed.results)
  ) {
    return {}
  }

  const results: QuizResultsData = {}

  for (const [moduleId, savedQuizzes] of Object.entries(parsed.results)) {
    if (!isRecord(savedQuizzes)) continue

    for (const [quizId, saved] of Object.entries(savedQuizzes)) {
      const parsedResults = parseLatestAndBest(saved)
      if (!parsedResults) continue

      const moduleResults = (results[moduleId] ??= {})
      moduleResults[quizId] = parsedResults
    }
  }

  return results
}

function loadQuizResults(): QuizResultsLoadResult {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return {
      results: raw ? parseQuizResults(raw) : {},
      isAvailable: true,
    }
  } catch {
    return { results: {}, isAvailable: false }
  }
}

function saveQuizResults(results: QuizResultsData): boolean {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: STORAGE_VERSION, results }),
    )
    return true
  } catch {
    return false
  }
}

function clearQuizResults(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export const localStorageQuizResultsRepository: QuizResultsRepository = {
  load: async () => loadQuizResults(),
  save: async (results) => saveQuizResults(results),
  clear: async () => clearQuizResults(),
}
