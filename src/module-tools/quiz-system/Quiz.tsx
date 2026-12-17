/**
  File: Quiz.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Reusable multiple-choice quiz: one question at a time with instant feedback and retries.
  - Modules supply questions, record correct answers, and render their own finish screen.

  Usage:
  - <Quiz questions isComplete onStart onQuestionCorrect renderComplete />

  Notes:
  - Preserves question order and shuffles answer choices on entry and restart.
  - Correct-answer progress is tracked for the current attempt.
  - Wrong answers can be retried; a correct answer locks the options and offers Next or Finish.
 */

// React
import { useEffect, useRef, useState, type ReactNode } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { QuizQuestion } from './types'

function shuffleOptionIds(
  question: QuizQuestion,
  previousOrder?: readonly string[],
) {
  const shuffledIds = question.options.map((option) => option.id)

  for (let index = shuffledIds.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    const currentId = shuffledIds[index]!
    shuffledIds[index] = shuffledIds[randomIndex]!
    shuffledIds[randomIndex] = currentId
  }

  const previousCorrectPosition = previousOrder?.indexOf(
    question.correctOptionId,
  )
  const correctPosition = shuffledIds.indexOf(question.correctOptionId)

  if (
    shuffledIds.length > 1 &&
    previousCorrectPosition !== undefined &&
    previousCorrectPosition >= 0 &&
    correctPosition === previousCorrectPosition
  ) {
    const newPosition = Math.floor(Math.random() * (shuffledIds.length - 1))
    const targetPosition =
      newPosition >= correctPosition ? newPosition + 1 : newPosition
    const targetOptionId = shuffledIds[targetPosition]!
    shuffledIds[targetPosition] = shuffledIds[correctPosition]!
    shuffledIds[correctPosition] = targetOptionId
  }

  return shuffledIds
}

function shuffleAnswerOrders(
  questions: readonly QuizQuestion[],
  previousOrders?: Readonly<Record<string, readonly string[]>>,
) {
  return Object.fromEntries(
    questions.map((question) => [
      question.id,
      shuffleOptionIds(question, previousOrders?.[question.id]),
    ]),
  )
}

type QuizProps = {
  questions: readonly QuizQuestion[]
  isComplete: boolean
  onStart: () => void
  completedQuestionIds?: readonly string[]
  onQuestionCorrect: (questionId: string) => void
  renderComplete: (controls: { restart: () => void }) => ReactNode
}

export function Quiz({
  questions,
  isComplete,
  onStart,
  completedQuestionIds = [],
  onQuestionCorrect,
  renderComplete,
}: QuizProps) {
  const { t } = useTranslation('moduleTools')
  const [answerOrders, setAnswerOrders] = useState(() =>
    shuffleAnswerOrders(questions),
  )
  const total = questions.length
  const completedQuestions = questions.filter(({ id }) =>
    completedQuestionIds.includes(id),
  )
  const [questionIndex, setQuestionIndex] = useState(() => {
    const completedIds = new Set(completedQuestions.map(({ id }) => id))
    return questions.findIndex(({ id }) => !completedIds.has(id))
  })
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(
    isComplete ? questions.length : completedQuestions.length,
  )
  const [hasCompletedAttempt, setHasCompletedAttempt] = useState(false)
  const [isRetrying, setIsRetrying] = useState(false)
  const isQuizComplete = hasCompletedAttempt || (isComplete && !isRetrying)
  const hasStartedRef = useRef(false)

  useEffect(() => {
    if (isComplete || hasStartedRef.current) return

    hasStartedRef.current = true
    onStart()
  }, [isComplete, onStart])

  const question = questions[questionIndex]
  const answerOrder = question
    ? (answerOrders[question.id] ?? question.options.map((option) => option.id))
    : []
  const displayedOptions = question
    ? answerOrder.map((optionId) => {
        const option = question.options.find((entry) => entry.id === optionId)

        if (!option) {
          throw new Error(
            `Quiz question "${question.id}" references missing option "${optionId}".`,
          )
        }

        return option
      })
    : []
  const correctOptionIndex = question
    ? answerOrder.indexOf(question.correctOptionId)
    : -1

  if (isQuizComplete || !question) {
    return (
      <div className="space-y-4">
        <p className="text-sm font-semibold text-pine">
          {t('quiz.progress', { correct: correctCount, total })}
        </p>
        {renderComplete({
          restart: () => {
            setHasCompletedAttempt(false)
            setIsRetrying(true)
            setCorrectCount(0)
            setSelected(null)
            setAnswerOrders(shuffleAnswerOrders(questions, answerOrders))
            setQuestionIndex(0)
          },
        })}
      </div>
    )
  }

  const isCorrect = selected !== null && selected === correctOptionIndex
  const isLastQuestion = questionIndex === total - 1

  const chooseOption = (optionIndex: number) => {
    setSelected(optionIndex)

    if (optionIndex === correctOptionIndex) {
      setCorrectCount((count) => count + 1)
    }
  }

  const goToNext = () => {
    setSelected(null)
    onQuestionCorrect(question.id)

    if (isLastQuestion) {
      setQuestionIndex(total)
      setHasCompletedAttempt(true)
    } else {
      setQuestionIndex((index) => index + 1)
    }
  }

  return (
    <div className="panel space-y-6">
      <p className="text-sm font-semibold text-pine">
        {t('quiz.progress', { correct: correctCount, total })}
      </p>
      <fieldset>
        <legend className="mb-4 text-xl font-semibold">
          {question.prompt}
        </legend>
        {question.media && <div className="mb-4">{question.media}</div>}
        <div className="grid gap-3">
          {displayedOptions.map((option, optionIndex) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected === optionIndex}
              disabled={isCorrect}
              className="button-secondary"
              onClick={() => chooseOption(optionIndex)}
            >
              {option.text}
            </button>
          ))}
        </div>
      </fieldset>
      <p role="status" className="min-h-16 font-medium text-pine">
        {selected !== null &&
          (isCorrect ? question.correctFeedback : question.incorrectFeedback)}
      </p>
      {isCorrect && (
        <button type="button" className="button" onClick={goToNext}>
          {t(isLastQuestion ? 'quiz.finish' : 'quiz.next')}
        </button>
      )}
    </div>
  )
}
