/**
  File: QuizResultsProvider.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Own quiz result state and persist latest and best attempts through a repository.

  Usage:
  - Wrap quiz consumers and optionally provide a fallback while storage loads.

  Notes:
  - State changes are optimistic so learners can continue if persistence is unavailable.
  - Writes are queued to prevent a slower save from overwriting a newer attempt.
 */

// React
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

// Application code
import {
  recordSimulatedResult as recordDevelopmentResult,
  type QuizResultRecorder,
} from '../development/recordSimulatedResult'
import {
  QuizResultsDevToolsContext,
  type QuizResultsDevToolsContextValue,
} from '../development/useQuizResultsDevTools'
import { localStorageQuizResultsRepository } from '../repository/localStorageQuizResultsRepository'
import type { QuizResultsRepository } from '../repository/QuizResultsRepository'
import type {
  QuizQuestionResults,
  QuizResult,
  QuizResultInput,
  QuizResultsData,
  SimulatedQuizResultOptions,
} from '../types'
import {
  QuizResultsContext,
  type QuizResultsContextValue,
} from './QuizResultsContext'

type QuizResultsProviderProps = {
  children: ReactNode
  fallback?: ReactNode
  repository?: QuizResultsRepository
}

function validateResultInput(input: QuizResultInput) {
  if (
    !Number.isInteger(input.correct) ||
    input.correct < 0 ||
    !Number.isInteger(input.total) ||
    input.total < 0 ||
    input.correct > input.total ||
    typeof input.passed !== 'boolean'
  ) {
    throw new TypeError(
      'Quiz result counts must contain valid nonnegative integers.',
    )
  }
}

function copyQuestionResults(
  results: QuizQuestionResults,
): QuizQuestionResults {
  return Object.fromEntries(
    Object.entries(results).filter(
      (entry): entry is [string, boolean] => typeof entry[1] === 'boolean',
    ),
  )
}

function createResult(
  attemptNumber: number,
  input: QuizResultInput,
): QuizResult {
  validateResultInput(input)

  const percentage = input.total === 0 ? 0 : (input.correct / input.total) * 100
  const completedAt = input.completedAt ?? new Date().toISOString()

  if (Number.isNaN(Date.parse(completedAt))) {
    throw new TypeError('Quiz result completedAt must be a valid timestamp.')
  }

  return {
    attemptNumber,
    correct: input.correct,
    total: input.total,
    percentage,
    passed: input.passed,
    completedAt,
    questionResults: copyQuestionResults(input.questionResults),
  }
}

function isBetterResult(next: QuizResult, current: QuizResult) {
  if (next.percentage !== current.percentage) {
    return next.percentage > current.percentage
  }
  if (next.correct !== current.correct) return next.correct > current.correct
  return next.passed && !current.passed
}

export function QuizResultsProvider({
  children,
  fallback = null,
  repository = localStorageQuizResultsRepository,
}: QuizResultsProviderProps) {
  const [results, setResults] = useState<QuizResultsData>({})
  const [isStorageAvailable, setIsStorageAvailable] = useState(true)
  const [loadedRepository, setLoadedRepository] =
    useState<QuizResultsRepository | null>(null)
  const resultsRef = useRef<QuizResultsData>({})
  const writeSequenceRef = useRef(0)
  const writeQueueRef = useRef(Promise.resolve())

  useEffect(() => {
    let isCurrent = true
    writeSequenceRef.current += 1

    void repository
      .load()
      .then((loadResult) => {
        if (!isCurrent) return

        resultsRef.current = loadResult.results
        setResults(loadResult.results)
        setIsStorageAvailable(loadResult.isAvailable)
        setLoadedRepository(repository)
      })
      .catch((error: unknown) => {
        console.error('Failed to load quiz results.', error)
        if (!isCurrent) return

        resultsRef.current = {}
        setResults({})
        setIsStorageAvailable(false)
        setLoadedRepository(repository)
      })

    return () => {
      isCurrent = false
    }
  }, [repository])

  const commitResults = useCallback(
    (next: QuizResultsData) => {
      resultsRef.current = next
      setResults(next)

      const writeSequence = ++writeSequenceRef.current
      const write = writeQueueRef.current.then(() => repository.save(next))
      writeQueueRef.current = write.then(
        () => undefined,
        () => undefined,
      )

      return write
        .then((isAvailable) => {
          if (writeSequence === writeSequenceRef.current) {
            setIsStorageAvailable(isAvailable)
          }
          return isAvailable
        })
        .catch((error: unknown) => {
          console.error('Failed to save quiz results.', error)
          if (writeSequence === writeSequenceRef.current) {
            setIsStorageAvailable(false)
          }
          return false
        })
    },
    [repository],
  )

  const recordResult = useCallback<QuizResultRecorder>(
    async (moduleId, quizId, input) => {
      const current = resultsRef.current
      const saved = current[moduleId]?.[quizId]
      const result = createResult((saved?.latest.attemptNumber ?? 0) + 1, input)
      const best =
        saved && !isBetterResult(result, saved.best) ? saved.best : result
      const next: QuizResultsData = {
        ...current,
        [moduleId]: {
          ...current[moduleId],
          [quizId]: { latest: result, best },
        },
      }

      await commitResults(next)
      return result
    },
    [commitResults],
  )

  const getLatest = useCallback(
    (moduleId: string, quizId: string) =>
      results[moduleId]?.[quizId]?.latest ?? null,
    [results],
  )

  const getBest = useCallback(
    (moduleId: string, quizId: string) =>
      results[moduleId]?.[quizId]?.best ?? null,
    [results],
  )

  const clear = useCallback(async () => {
    try {
      await writeQueueRef.current
      writeSequenceRef.current += 1
      const isAvailable = await repository.clear()
      resultsRef.current = {}
      setResults({})
      setIsStorageAvailable(isAvailable)
      return isAvailable
    } catch (error) {
      console.error('Failed to clear quiz results.', error)
      setIsStorageAvailable(false)
      return false
    }
  }, [repository])
  const clearResult = useCallback(
    async (moduleId: string, quizId: string) => {
      if (!resultsRef.current[moduleId]?.[quizId]) return true
      const moduleResults = { ...resultsRef.current[moduleId] }
      delete moduleResults[quizId]
      const next = { ...resultsRef.current, [moduleId]: moduleResults }
      if (Object.keys(moduleResults).length === 0) delete next[moduleId]
      return commitResults(next)
    },
    [commitResults],
  )

  const simulate = useCallback(
    (moduleId: string, quizId: string, options?: SimulatedQuizResultOptions) =>
      recordDevelopmentResult(recordResult, moduleId, quizId, options),
    [recordResult],
  )

  const contextValue = useMemo<QuizResultsContextValue>(
    () => ({
      results,
      isStorageAvailable,
      recordResult,
      getLatest,
      getBest,
    }),
    [results, isStorageAvailable, recordResult, getLatest, getBest],
  )

  const devToolsContextValue = useMemo<QuizResultsDevToolsContextValue>(
    () => ({
      clearQuizResults: clear,
      clear,
      clearResult,
      recordSimulatedResult: simulate,
    }),
    [clear, clearResult, simulate],
  )

  if (loadedRepository !== repository) return fallback

  return (
    <QuizResultsContext.Provider value={contextValue}>
      <QuizResultsDevToolsContext.Provider value={devToolsContextValue}>
        {children}
      </QuizResultsDevToolsContext.Provider>
    </QuizResultsContext.Provider>
  )
}
