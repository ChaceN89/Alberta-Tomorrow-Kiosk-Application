/**
  File: buildQuizQuestions.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Merge module quiz definitions with localized question content.

  Usage:
  - ModuleQuizPage calls this before rendering the shared quiz runner.

  Notes:
  - Missing option, sequence, matching, or accepted-answer data fails explicitly.
 */

// Application code
import type { QuizQuestionSetup } from './quizDefinition'
import type { QuizQuestion } from './types'

type LocalizedContent = {
  prompt: string
  correct: string
  tryAgain: string
  options?: Readonly<Record<string, string>>
  items?: Readonly<Record<string, string>>
  leftItems?: Readonly<Record<string, string>>
  rightItems?: Readonly<Record<string, string>>
  acceptedAnswers?: readonly string[]
  trueLabel?: string
  falseLabel?: string
  placeholder?: string
  mapLabel?: string
}

const toItems = (values: Readonly<Record<string, string>> | undefined) =>
  Object.entries(values ?? {}).map(([id, text]) => ({ id, text }))

export function buildQuizQuestions(
  definitions: readonly QuizQuestionSetup[],
  localizedQuestions: Readonly<Record<string, LocalizedContent>>,
): QuizQuestion[] {
  return definitions.map((definition) => {
    const localized = localizedQuestions[definition.id]
    if (!localized) {
      throw new Error(
        `Quiz question "${definition.id}" references missing localized content.`,
      )
    }
    const base = {
      id: definition.id,
      prompt: localized.prompt,
      correctFeedback: localized.correct,
      incorrectFeedback: localized.tryAgain,
      hint: definition.hint,
    }

    if (definition.type === 'multipleChoice') {
      return {
        ...base,
        type: definition.type,
        options: toItems(localized.options),
        correctOptionId: definition.correctOptionId,
      }
    }
    if (definition.type === 'trueFalse') {
      return {
        ...base,
        type: definition.type,
        correctValue: definition.correctValue,
        values: [true, false],
        trueLabel: localized.trueLabel,
        falseLabel: localized.falseLabel,
      }
    }
    if (definition.type === 'selectAll') {
      return {
        ...base,
        type: definition.type,
        options: toItems(localized.options),
        correctOptionIds: definition.correctOptionIds,
      }
    }
    if (definition.type === 'shortAnswer') {
      if (!localized.acceptedAnswers?.length) {
        throw new Error(
          `Short-answer question "${definition.id}" has no accepted answers.`,
        )
      }
      return {
        ...base,
        type: definition.type,
        acceptedAnswers: localized.acceptedAnswers,
        placeholder: localized.placeholder,
      }
    }
    if (definition.type === 'ordering') {
      return {
        ...base,
        type: definition.type,
        items: toItems(localized.items),
        correctOrderIds: definition.correctOrderIds,
      }
    }
    if (definition.type === 'matching') {
      return {
        ...base,
        type: definition.type,
        leftItems: toItems(localized.leftItems),
        rightItems: toItems(localized.rightItems),
        correctPairs: definition.correctPairs,
      }
    }
    if (definition.type === 'mapPlacement') {
      return {
        ...base,
        type: definition.type,
        view: definition.view,
        acceptedCenter: definition.acceptedCenter,
        acceptedRadiusMeters: definition.acceptedRadiusMeters,
        acceptedPolygon: definition.acceptedPolygon,
        mapLabel: localized.mapLabel,
      }
    }
    return {
      ...base,
      type: definition.type,
      options: toItems(localized.options),
      correctOptionIds: definition.correctOptionIds,
      view: definition.view,
      maxBounds: definition.maxBounds,
      layers: definition.layers,
      mapLabel: localized.mapLabel,
    }
  })
}

export function isQuizAnswerCorrect(
  question: QuizQuestion,
  answer: import('./types').QuizAnswer,
): boolean {
  if (answer.type !== question.type) return false

  switch (question.type) {
    case 'multipleChoice':
      return (
        answer.type === 'multipleChoice' &&
        answer.optionId === question.correctOptionId
      )
    case 'trueFalse':
      return (
        answer.type === 'trueFalse' && answer.value === question.correctValue
      )
    case 'selectAll': {
      if (answer.type !== 'selectAll') return false
      const selected = new Set(answer.optionIds)
      const correct = new Set(question.correctOptionIds)
      return (
        selected.size === correct.size &&
        [...correct].every((id) => selected.has(id))
      )
    }
    case 'shortAnswer':
      return (
        answer.type === 'shortAnswer' &&
        question.acceptedAnswers.some(
          (accepted) =>
            normalizeAnswer(accepted) === normalizeAnswer(answer.value),
        )
      )
    case 'ordering':
      return (
        answer.type === 'ordering' &&
        question.correctOrderIds.length === answer.itemIds.length &&
        question.correctOrderIds.every(
          (id, index) => answer.itemIds[index] === id,
        )
      )
    case 'matching':
      return (
        answer.type === 'matching' &&
        Object.keys(question.correctPairs).every(
          (leftId) => answer.pairs[leftId] === question.correctPairs[leftId],
        )
      )
    case 'mapPlacement':
      return (
        answer.type === 'mapPlacement' &&
        (question.acceptedPolygon
          ? isPointInPolygon(answer.coordinates, question.acceptedPolygon)
          : distanceMeters(answer.coordinates, question.acceptedCenter) <=
            question.acceptedRadiusMeters)
      )
    case 'mapLayerSelect': {
      if (answer.type !== 'mapLayerSelect') return false
      const selected = new Set(answer.optionIds)
      const correct = new Set(question.correctOptionIds)
      return (
        selected.size === correct.size &&
        [...correct].every((id) => selected.has(id))
      )
    }
  }
}

function normalizeAnswer(value: string) {
  return value
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLocaleLowerCase()
    .replace(/^(?:a|an|the)\s+/, '')
    .replace(/^(?:un|une|le|la|les)\s+/, '')
}

function isPointInPolygon(
  point: [number, number],
  polygon: readonly (readonly [number, number])[],
) {
  const [longitude, latitude] = point
  let inside = false
  for (
    let index = 0, previous = polygon.length - 1;
    index < polygon.length;
    previous = index++
  ) {
    const [currentLongitude, currentLatitude] = polygon[index]!
    const [previousLongitude, previousLatitude] = polygon[previous]!
    const intersects =
      currentLatitude > latitude !== previousLatitude > latitude &&
      longitude <
        ((previousLongitude - currentLongitude) *
          (latitude - currentLatitude)) /
          (previousLatitude - currentLatitude) +
          currentLongitude
    if (intersects) inside = !inside
  }
  return inside
}

function distanceMeters(
  first: [number, number],
  second: [number, number],
): number {
  const earthRadius = 6_371_000
  const radians = (value: number) => (value * Math.PI) / 180
  const latitude = radians(second[1] - first[1])
  const longitude = radians(second[0] - first[0])
  const a =
    Math.sin(latitude / 2) ** 2 +
    Math.cos(radians(first[1])) *
      Math.cos(radians(second[1])) *
      Math.sin(longitude / 2) ** 2
  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}
