/**
  File: ModuleQuizPage.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Build and run a module quiz, save its latest/best result, and show a safe summary.

  Usage:
  - Rendered by /expeditions/:moduleId/quizzes/:quizId.

  Notes:
  - The answer key is never shown in the result summary.
 */

// React
import { useMemo, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link, useParams } from 'react-router-dom'

// Application code
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleDestinationGate } from '@/components/modules/ModuleDestinationGate'
import { Quiz } from '@/module-tools/quiz-system/Quiz'
import { buildQuizQuestions } from '@/module-tools/quiz-system/buildQuizQuestions'
import type { QuizAttempt } from '@/module-tools/quiz-system/types'
import { visibleModules } from '@/modules/registry'
import { getModuleOverviewPath } from '@/modules/routes'
import type { LearningModule } from '@/modules/types'
import { useReportDestination } from '@/save-data/expedition-session'
import { useQuizResults } from '@/save-data/quiz-results'
import { useModuleCheckpointProps } from './useModuleCheckpointProps'

function QuizRunner({
  module,
  quizId,
}: {
  module: LearningModule
  quizId: string
}) {
  const { t: tTools, i18n } = useTranslation('moduleTools')
  const checkpointProps = useModuleCheckpointProps(module)
  const { recordResult, getLatest, getBest } = useQuizResults()
  useReportDestination(module.id, { type: 'quiz', quizId })
  const quiz = module.quizzes?.find((entry) => entry.id === quizId)
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null)
  const [runKey, setRunKey] = useState(0)
  const [isSaving, setIsSaving] = useState(false)

  const questions = useMemo(() => {
    if (!quiz) return []
    const localized = i18n.getResource(
      i18n.resolvedLanguage ?? i18n.language,
      module.translationNamespace,
      `quizzes.${quiz.id}.questions`,
    ) as unknown as Record<
      string,
      {
        prompt: string
        correct: string
        tryAgain: string
        options?: Record<string, string>
        items?: Record<string, string>
        leftItems?: Record<string, string>
        rightItems?: Record<string, string>
        acceptedAnswers?: readonly string[]
        trueLabel?: string
        falseLabel?: string
        placeholder?: string
        mapLabel?: string
      }
    >
    return buildQuizQuestions(quiz.questions, localized)
  }, [i18n, module.translationNamespace, quiz])

  if (!quiz) return <ModuleNotFound />

  const title = i18n.t(quiz.titleKey, {
    ns: module.translationNamespace,
    defaultValue: quiz.titleKey,
  })
  const latest = getLatest(module.id, quiz.id)
  const best = getBest(module.id, quiz.id)

  const finishAttempt = async (finished: QuizAttempt) => {
    setIsSaving(true)
    try {
      await recordResult(module.id, quiz.id, {
        correct: finished.correct,
        total: finished.total,
        percentage: finished.percentage,
        passed: finished.passed,
        questionResults: Object.fromEntries(
          finished.questionResults.map((entry) => [
            entry.questionId,
            entry.isCorrect,
          ]),
        ),
      })
      if (finished.passed)
        checkpointProps.reachCheckpoint(quiz.passCheckpointId)
      setAttempt(finished)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section aria-labelledby="quiz-title" className="quiz-immersive">
      <main className="quiz-immersive__content">
        {attempt ? (
          <section
            className="panel mx-auto w-full space-y-5 xl:max-w-6xl"
            aria-labelledby="quiz-result-title"
          >
            <div className="quiz-stage__context">
              <h1 id="quiz-title" className="truncate" title={title}>
                {title}
              </h1>
              <span className="shrink-0 text-sm text-muted">
                {latest
                  ? tTools('quiz.previousResult', {
                      score: Math.round(latest.percentage),
                    })
                  : tTools('quiz.firstAttempt')}
              </span>
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-pine">
                {tTools('quiz.resultLabel')}
              </p>
              <h2 id="quiz-result-title" className="text-3xl">
                {attempt.passed
                  ? tTools('quiz.passed')
                  : tTools('quiz.notPassed')}
              </h2>
              <p className="mt-2 text-4xl font-bold text-pine">
                {Math.round(attempt.percentage * 100)}%
              </p>
              <p className="text-muted">
                {tTools('quiz.progress', {
                  correct: attempt.correct,
                  total: attempt.total,
                })}
              </p>
            </div>
            {best && (
              <p className="text-center text-sm font-semibold text-muted">
                {tTools('quiz.bestScore', {
                  score: Math.round(best.percentage),
                })}
              </p>
            )}
            <ol className="grid gap-2 sm:grid-cols-2">
              {attempt.questionResults.map((result, index) => (
                <li
                  key={result.questionId}
                  className="flex items-center justify-between rounded-lg bg-canvas px-3 py-2 text-sm"
                >
                  <span>
                    {tTools('quiz.questionNumber', { number: index + 1 })}
                  </span>
                  <strong
                    className={result.isCorrect ? 'text-pine' : 'text-red-700'}
                  >
                    {result.isCorrect
                      ? tTools('quiz.correct')
                      : tTools('quiz.incorrect')}
                  </strong>
                </li>
              ))}
            </ol>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                className="button-secondary"
                onClick={() => {
                  setAttempt(null)
                  setRunKey((key) => key + 1)
                }}
              >
                {tTools('quiz.retry')}
              </button>
              <Link className="button" to={getModuleOverviewPath(module.id)}>
                {tTools('quiz.backToOverview')}
              </Link>
            </div>
          </section>
        ) : (
          <Quiz
            key={runKey}
            module={module}
            questions={questions}
            passingScore={quiz.passingScore}
            title={title}
            attemptLabel={
              latest
                ? tTools('quiz.previousResult', {
                    score: Math.round(latest.percentage),
                  })
                : tTools('quiz.firstAttempt')
            }
            isCheckpointReached={checkpointProps.isCheckpointReached}
            onComplete={(finished) => void finishAttempt(finished)}
          />
        )}
        {isSaving && !attempt && (
          <p role="status" className="text-sm text-muted">
            {tTools('quiz.saving')}
          </p>
        )}
      </main>
    </section>
  )
}

export function ModuleQuizPage() {
  const { moduleId, quizId } = useParams()
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module || !quizId) return <ModuleNotFound />

  return (
    <ModuleDestinationGate
      module={module}
      destination={{ type: 'quiz', quizId }}
      isFullScreen
    >
      <QuizRunner module={module} quizId={quizId} />
    </ModuleDestinationGate>
  )
}
