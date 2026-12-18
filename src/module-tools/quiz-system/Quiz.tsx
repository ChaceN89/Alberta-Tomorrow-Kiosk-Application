/**
  File: Quiz.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Run one-question-at-a-time quizzes with submit, locked feedback, and hint rewards.

  Usage:
  - ModuleQuizPage passes localized questions and checkpoint access.

  Notes:
  - Only the first submitted answer is scored; later navigation cannot change it.
 */

// React
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Notifications
import { toast } from 'react-hot-toast'

// Map library
import {
  FullscreenControl,
  Layer,
  Map,
  Marker,
  NavigationControl,
  Source,
} from 'react-map-gl/maplibre'
import type { Map as MapLibreMap, StyleSpecification } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { Feature, Polygon } from 'geojson'

// Application code
import { NOTIFICATION_TOASTER_ID } from '@/components/toasts/toasterIds'
import {
  albertaBoundarySettings,
  getBasemapStyle,
} from '@/mapping/map-settings/globalMapSettings'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import {
  translateMediaHotspots,
  translateMessageViewerContent,
} from '@/modules/utils/translateMediaHotspots'
import type { LearningModule } from '@/modules/types'
import { isQuizAnswerCorrect } from './buildQuizQuestions'
import type {
  QuizAnswer,
  QuizAttempt,
  QuizQuestion,
  QuizQuestionResult,
  QuizHintDefinition,
} from './types'

type QuizProps = {
  module: LearningModule
  title: string
  attemptLabel: string
  questions: readonly QuizQuestion[]
  onComplete: (attempt: QuizAttempt) => void
  isCheckpointReached: (checkpointId: string) => boolean
  passingScore: number
}

type QuestionInputProps = {
  question: QuizQuestion
  answer: QuizAnswer | null
  onAnswer: (answer: QuizAnswer) => void
  disabled: boolean
  revealAcceptedArea?: boolean
}

const LIBERTY_STYLE = getBasemapStyle('liberty').style as
  string | StyleSpecification
const ALBERTA_BOUNDS: [number, number, number, number] = [-120, 49, -110, 60]
const QUIZ_MAP_MAX_BOUNDS: [number, number, number, number] = [
  -165, 25, -55, 80,
]

function hideQuizMapLabels(map: MapLibreMap) {
  for (const layer of map.getStyle().layers ?? []) {
    if (layer.type === 'symbol') {
      map.setLayoutProperty(layer.id, 'visibility', 'none')
    }
  }
}

function createCircle(
  center: [number, number],
  radiusMeters: number,
  steps = 64,
): Feature<Polygon> {
  const earthRadius = 6_371_000
  const angularDistance = radiusMeters / earthRadius
  const [longitude, latitude] = center
  const centerLatitude = (latitude * Math.PI) / 180
  const centerLongitude = (longitude * Math.PI) / 180
  const coordinates = Array.from({ length: steps }, (_, index) => {
    const bearing = (index / steps) * Math.PI * 2
    const latitudeRadians = Math.asin(
      Math.sin(centerLatitude) * Math.cos(angularDistance) +
        Math.cos(centerLatitude) *
          Math.sin(angularDistance) *
          Math.cos(bearing),
    )
    const longitudeRadians =
      centerLongitude +
      Math.atan2(
        Math.sin(bearing) *
          Math.sin(angularDistance) *
          Math.cos(centerLatitude),
        Math.cos(angularDistance) -
          Math.sin(centerLatitude) * Math.sin(latitudeRadians),
      )
    return [
      (longitudeRadians * 180) / Math.PI,
      (latitudeRadians * 180) / Math.PI,
    ]
  })
  coordinates.push([...coordinates[0]!])

  return {
    type: 'Feature',
    properties: {},
    geometry: { type: 'Polygon', coordinates: [coordinates] },
  }
}

function createPolygon(
  coordinates: readonly (readonly [number, number])[],
): Feature<Polygon> {
  const ring = coordinates.map(([longitude, latitude]) => [longitude, latitude])
  const first = ring[0]
  const last = ring[ring.length - 1]
  if (first && last && (first[0] !== last[0] || first[1] !== last[1])) {
    ring.push([...first])
  }
  return {
    type: 'Feature',
    properties: {},
    geometry: { type: 'Polygon', coordinates: [ring] },
  }
}

function AlbertaBoundary() {
  return (
    <Source
      id={albertaBoundarySettings.sourceId}
      type="geojson"
      data={albertaBoundarySettings.url}
    >
      <Layer
        id={`${albertaBoundarySettings.outlineLayerId}-quiz`}
        type="line"
        paint={{
          'line-color': albertaBoundarySettings.color,
          'line-width': albertaBoundarySettings.lineWidthPixels,
          'line-opacity': albertaBoundarySettings.lineOpacity,
        }}
      />
    </Source>
  )
}

function shuffle<T>(items: readonly T[]): T[] {
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]]
  }
  return shuffled
}

function randomizeQuestionAnswers(question: QuizQuestion): QuizQuestion {
  switch (question.type) {
    case 'multipleChoice':
    case 'selectAll':
    case 'mapLayerSelect':
      return { ...question, options: shuffle(question.options) }
    case 'trueFalse':
      return { ...question, values: shuffle(question.values) }
    case 'ordering':
      return { ...question, items: shuffle(question.items) }
    case 'matching':
      return { ...question, rightItems: shuffle(question.rightItems) }
    default:
      return question
  }
}

function getDevelopmentAnswer(question: QuizQuestion) {
  switch (question.type) {
    case 'multipleChoice':
      return (
        question.options.find(
          (option) => option.id === question.correctOptionId,
        )?.text ?? question.correctOptionId
      )
    case 'trueFalse':
      return question.correctValue
        ? (question.trueLabel ?? 'True')
        : (question.falseLabel ?? 'False')
    case 'selectAll':
    case 'mapLayerSelect':
      return question.options
        .filter((option) => question.correctOptionIds.includes(option.id))
        .map((option) => option.text)
        .join(', ')
    case 'shortAnswer':
      return question.acceptedAnswers[0] ?? 'No accepted answer configured'
    case 'ordering':
      return question.correctOrderIds
        .map((id) => question.items.find((item) => item.id === id)?.text ?? id)
        .join(' → ')
    case 'matching':
      return Object.entries(question.correctPairs)
        .map(([leftId, rightId]) => {
          const left =
            question.leftItems.find((item) => item.id === leftId)?.text ??
            leftId
          const right =
            question.rightItems.find((item) => item.id === rightId)?.text ??
            rightId
          return `${left} → ${right}`
        })
        .join('; ')
    case 'mapPlacement':
      return question.acceptedPolygon
        ? 'Place the marker inside the displayed answer polygon.'
        : `Place the marker within ${Math.round(question.acceptedRadiusMeters / 1000)} km of the target.`
  }
}

function initialAnswer(question: QuizQuestion): QuizAnswer | null {
  switch (question.type) {
    case 'selectAll':
      return { type: 'selectAll', optionIds: [] }
    case 'mapLayerSelect':
      return { type: 'mapLayerSelect', optionIds: [] }
    case 'ordering':
      return {
        type: 'ordering',
        itemIds: question.items.map((item) => item.id),
      }
    case 'matching':
      return { type: 'matching', pairs: {} }
    default:
      return null
  }
}

function isAnswered(answer: QuizAnswer | null, question: QuizQuestion) {
  if (!answer) return false
  if (answer.type === 'shortAnswer') return answer.value.trim().length > 0
  if (answer.type === 'selectAll') return answer.optionIds.length > 0
  if (answer.type === 'mapLayerSelect') return answer.optionIds.length > 0
  if (answer.type === 'ordering') return answer.itemIds.length > 0
  if (answer.type === 'matching' && question.type === 'matching')
    return (
      Object.keys(answer.pairs).length === question.leftItems.length &&
      Object.values(answer.pairs).every(Boolean)
    )
  return true
}

function MapLayerQuestionInput({
  question,
  answer,
  onAnswer,
  disabled,
}: QuestionInputProps & {
  question: Extract<QuizQuestion, { type: 'mapLayerSelect' }>
}) {
  const { t } = useTranslation('moduleTools')
  const [visibleLayers, setVisibleLayers] = useState<string[]>([])
  const selected = new Set(
    answer?.type === 'mapLayerSelect' ? answer.optionIds : [],
  )

  const togglePreview = (layerId: string) => {
    setVisibleLayers((current) =>
      current.includes(layerId)
        ? current.filter((id) => id !== layerId)
        : [...current, layerId],
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(16rem,20rem)_minmax(0,1fr)]">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 rounded-xl border border-line bg-canvas p-3">
          <h3 className="w-full font-semibold">{t('quiz.previewMapLayers')}</h3>
          {question.layers.map((layer) => {
            const label =
              question.options.find((option) => option.id === layer.id)?.text ??
              layer.id
            const isVisible = visibleLayers.includes(layer.id)
            return (
              <button
                key={layer.id}
                type="button"
                className="button-secondary min-h-11 gap-2 px-3 py-2 text-sm"
                aria-pressed={isVisible}
                disabled={disabled}
                onClick={() => togglePreview(layer.id)}
              >
                <span
                  className="size-4 rounded border border-ink"
                  style={{ backgroundColor: layer.color }}
                  aria-hidden="true"
                />
                {t(isVisible ? 'quiz.hideMapLayer' : 'quiz.showMapLayer', {
                  layer: label,
                })}
              </button>
            )
          })}
        </div>
        <fieldset className="space-y-2">
          <legend className="font-semibold">{t('quiz.selectMapLayers')}</legend>
          {question.options.map((option) => (
            <label
              key={option.id}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 hover:bg-canvas"
            >
              <input
                type="checkbox"
                checked={selected.has(option.id)}
                disabled={disabled}
                onChange={(event) => {
                  const next = new Set(selected)
                  if (event.currentTarget.checked) next.add(option.id)
                  else next.delete(option.id)
                  onAnswer({ type: 'mapLayerSelect', optionIds: [...next] })
                }}
              />
              <span className="font-medium">{option.text}</span>
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-muted">
          {question.mapLabel ?? t('quiz.exploreMapLayers')}
        </p>
      </div>
      <div className="quiz-map-layers overflow-hidden rounded-xl border-2 border-line shadow-sm">
        <div className="quiz-map-layers__canvas">
          <Map
            mapLib={import('maplibre-gl')}
            mapStyle={LIBERTY_STYLE}
            initialViewState={{
              bounds: ALBERTA_BOUNDS,
              fitBoundsOptions: { padding: 36 },
            }}
            maxBounds={QUIZ_MAP_MAX_BOUNDS}
            minZoom={0}
            dragRotate={false}
            touchPitch={false}
            attributionControl={false}
            interactive={!disabled}
            style={{ width: '100%', height: '100%' }}
            onLoad={(event) => hideQuizMapLabels(event.target)}
          >
            <NavigationControl
              position="top-right"
              showCompass={false}
              visualizePitch={false}
            />
            <FullscreenControl position="top-right" />
            <AlbertaBoundary />
            {question.layers.map((layer) => {
              if (!visibleLayers.includes(layer.id)) return null
              const data: string | Feature<Polygon> = layer.dataUrl ?? {
                type: 'Feature',
                properties: {},
                geometry: {
                  type: 'Polygon',
                  coordinates: [
                    [
                      ...layer.coordinates!.map(([longitude, latitude]) => [
                        longitude,
                        latitude,
                      ]),
                      [...layer.coordinates![0]!],
                    ],
                  ],
                },
              }
              return (
                <Source
                  key={layer.id}
                  id={`quiz-layer-${question.id}-${layer.id}`}
                  type="geojson"
                  data={data}
                >
                  <Layer
                    id={`quiz-layer-fill-${question.id}-${layer.id}`}
                    type="fill"
                    paint={{
                      'fill-color': layer.color,
                      'fill-opacity': 0.42,
                    }}
                  />
                  <Layer
                    id={`quiz-layer-line-${question.id}-${layer.id}`}
                    type="line"
                    paint={{
                      'line-color': layer.color,
                      'line-width': 3,
                    }}
                  />
                </Source>
              )
            })}
          </Map>
        </div>
      </div>
    </div>
  )
}

function QuestionInput({
  question,
  answer,
  onAnswer,
  disabled,
  revealAcceptedArea = false,
}: QuestionInputProps) {
  const { t } = useTranslation('moduleTools')
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null)
  const matchSurfaceRef = useRef<HTMLDivElement>(null)
  const matchNodesRef = useRef<Record<string, HTMLElement | null>>({})
  const [matchLines, setMatchLines] = useState<
    { leftId: string; x1: number; y1: number; x2: number; y2: number }[]
  >([])

  useLayoutEffect(() => {
    if (question.type !== 'matching' || answer?.type !== 'matching') {
      return
    }
    const surface = matchSurfaceRef.current
    if (!surface) return
    const surfaceRect = surface.getBoundingClientRect()
    const lines = Object.entries(answer.pairs).flatMap(([leftId, rightId]) => {
      const left = matchNodesRef.current[`left-${leftId}`]
      const right = matchNodesRef.current[`right-${rightId}`]
      if (!left || !right) return []
      const leftRect = left.getBoundingClientRect()
      const rightRect = right.getBoundingClientRect()
      return [
        {
          leftId,
          x1: leftRect.right - surfaceRect.left,
          y1: leftRect.top + leftRect.height / 2 - surfaceRect.top,
          x2: rightRect.left - surfaceRect.left,
          y2: rightRect.top + rightRect.height / 2 - surfaceRect.top,
        },
      ]
    })
    const frame = requestAnimationFrame(() => setMatchLines(lines))
    return () => cancelAnimationFrame(frame)
  }, [answer, question])

  if (question.type === 'multipleChoice') {
    return (
      <div className="grid gap-3">
        {question.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="button-secondary justify-start text-left"
            aria-pressed={
              answer?.type === 'multipleChoice' && answer.optionId === option.id
            }
            disabled={disabled}
            onClick={() =>
              onAnswer({ type: 'multipleChoice', optionId: option.id })
            }
          >
            {option.text}
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'trueFalse') {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {question.values.map((value) => (
          <button
            key={String(value)}
            type="button"
            className="button-secondary"
            aria-pressed={
              answer?.type === 'trueFalse' && answer.value === value
            }
            disabled={disabled}
            onClick={() => onAnswer({ type: 'trueFalse', value })}
          >
            {value
              ? (question.trueLabel ?? t('quiz.true'))
              : (question.falseLabel ?? t('quiz.false'))}
          </button>
        ))}
      </div>
    )
  }

  if (question.type === 'selectAll') {
    const selected = new Set(
      answer?.type === 'selectAll' ? answer.optionIds : [],
    )
    return (
      <div className="grid gap-2">
        {question.options.map((option) => (
          <label
            key={option.id}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 hover:bg-canvas"
          >
            <input
              type="checkbox"
              checked={selected.has(option.id)}
              disabled={disabled}
              onChange={(event) => {
                const next = new Set(selected)
                if (event.currentTarget.checked) next.add(option.id)
                else next.delete(option.id)
                onAnswer({ type: 'selectAll', optionIds: [...next] })
              }}
            />
            <span className="font-medium">{option.text}</span>
          </label>
        ))}
      </div>
    )
  }

  if (question.type === 'shortAnswer') {
    return (
      <label className="block">
        <span className="mb-2 block font-semibold">
          {t('quiz.answerLabel')}
        </span>
        <input
          type="text"
          className="form-control w-full"
          value={answer?.type === 'shortAnswer' ? answer.value : ''}
          placeholder={question.placeholder}
          disabled={disabled}
          autoComplete="off"
          onChange={(event) =>
            onAnswer({
              type: 'shortAnswer',
              value: event.currentTarget.value,
            })
          }
        />
      </label>
    )
  }

  if (question.type === 'ordering') {
    const itemIds =
      answer?.type === 'ordering'
        ? answer.itemIds
        : question.items.map((item) => item.id)
    return (
      <ol className="grid gap-2">
        {itemIds.map((id, index) => (
          <li
            key={id}
            draggable={!disabled}
            className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3"
            onDragStart={(event) => {
              setDraggedItemId(id)
              event.dataTransfer.effectAllowed = 'move'
              event.dataTransfer.setData('text/plain', id)
            }}
            onDragOver={(event) => {
              if (!disabled) event.preventDefault()
            }}
            onDragEnter={(event) => {
              event.preventDefault()
              const movedId = draggedItemId
              if (!movedId) return
              const oldIndex = itemIds.indexOf(movedId)
              if (oldIndex < 0 || oldIndex === index) return
              const next = [...itemIds]
              next.splice(oldIndex, 1)
              next.splice(index, 0, movedId)
              onAnswer({ type: 'ordering', itemIds: next })
            }}
            onDrop={(event) => {
              event.preventDefault()
              setDraggedItemId(null)
            }}
            onDragEnd={() => setDraggedItemId(null)}
          >
            <span className="flex items-center gap-3 font-medium">
              <span
                className="cursor-grab text-xl text-muted active:cursor-grabbing"
                aria-hidden="true"
              >
                ⋮⋮
              </span>
              {question.items.find((item) => item.id === id)?.text}
            </span>
          </li>
        ))}
      </ol>
    )
  }

  if (question.type === 'matching') {
    const pairs = answer?.type === 'matching' ? answer.pairs : {}
    const usedRightIds = new Set(Object.values(pairs))
    return (
      <div ref={matchSurfaceRef} className="quiz-matching">
        <svg
          className="quiz-matching__lines"
          aria-hidden="true"
          focusable="false"
        >
          {matchLines.map((line) => (
            <line
              key={line.leftId}
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
            />
          ))}
        </svg>
        <div className="quiz-matching__column">
          <h3 className="sr-only">{t('quiz.matchLeftColumn')}</h3>
          {question.leftItems.map((left) => {
            const assignMatch = (rightId: string) => {
              onAnswer({
                type: 'matching',
                pairs: { ...pairs, [left.id]: rightId },
              })
              setDraggedItemId(null)
            }
            return (
              <div
                key={left.id}
                ref={(element) => {
                  matchNodesRef.current[`left-${left.id}`] = element
                }}
                className="quiz-matching__target"
                onDragOver={(event) => {
                  if (!disabled) event.preventDefault()
                }}
                onDrop={(event) => {
                  event.preventDefault()
                  const rightId =
                    draggedItemId ?? event.dataTransfer.getData('text/plain')
                  if (
                    rightId &&
                    question.rightItems.some((item) => item.id === rightId)
                  ) {
                    assignMatch(rightId)
                  }
                }}
              >
                <span className="font-medium">{left.text}</span>
                <select
                  className="form-control sr-only"
                  value={pairs[left.id] ?? ''}
                  disabled={disabled}
                  aria-label={`${t('quiz.matchLabel')}: ${left.text}`}
                  onChange={(event) => assignMatch(event.currentTarget.value)}
                >
                  <option value="">{t('quiz.chooseMatch')}</option>
                  {question.rightItems.map((right) => (
                    <option key={right.id} value={right.id}>
                      {right.text}
                    </option>
                  ))}
                </select>
              </div>
            )
          })}
        </div>
        <div
          className="quiz-matching__column"
          aria-label={t('quiz.dragMatches')}
        >
          <h3 className="sr-only">{t('quiz.matchRightColumn')}</h3>
          {question.rightItems.map((right) => {
            const isUsed = usedRightIds.has(right.id)
            return (
              <button
                key={right.id}
                ref={(element) => {
                  matchNodesRef.current[`right-${right.id}`] = element
                }}
                type="button"
                draggable={!disabled && !isUsed}
                className="quiz-matching__choice button-secondary cursor-grab active:cursor-grabbing aria-disabled:cursor-not-allowed"
                aria-disabled={disabled || isUsed}
                aria-label={`${t('quiz.dragMatch')}: ${right.text}`}
                onDragStart={(event) => {
                  setDraggedItemId(right.id)
                  event.dataTransfer.effectAllowed = 'move'
                  event.dataTransfer.setData('text/plain', right.id)
                }}
                onDragEnd={() => setDraggedItemId(null)}
              >
                <span aria-hidden="true">⋮⋮</span>
                {right.text}
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  if (question.type === 'mapLayerSelect') {
    return (
      <MapLayerQuestionInput
        question={question}
        answer={answer}
        onAnswer={onAnswer}
        disabled={disabled}
      />
    )
  }

  const coordinates =
    answer?.type === 'mapPlacement' ? answer.coordinates : undefined
  return (
    <div className="space-y-2">
      <div className="quiz-map-placement overflow-hidden rounded-xl border-2 border-line shadow-sm">
        <Map
          mapLib={import('maplibre-gl')}
          mapStyle={LIBERTY_STYLE}
          initialViewState={{
            bounds: ALBERTA_BOUNDS,
            fitBoundsOptions: { padding: 36 },
          }}
          maxBounds={QUIZ_MAP_MAX_BOUNDS}
          minZoom={0}
          attributionControl={false}
          dragRotate={false}
          touchPitch={false}
          interactive={!disabled}
          style={{ width: '100%', height: '100%' }}
          onLoad={(event) => hideQuizMapLabels(event.target)}
          onClick={(event) =>
            onAnswer({
              type: 'mapPlacement',
              coordinates: [event.lngLat.lng, event.lngLat.lat],
            })
          }
        >
          <NavigationControl
            position="top-right"
            showCompass={false}
            visualizePitch={false}
          />
          <FullscreenControl position="top-right" />
          <AlbertaBoundary />
          {revealAcceptedArea && (
            <Source
              id={`quiz-accepted-area-${question.id}`}
              type="geojson"
              data={
                question.acceptedPolygon
                  ? createPolygon(question.acceptedPolygon)
                  : createCircle(
                      question.acceptedCenter,
                      question.acceptedRadiusMeters,
                    )
              }
            >
              <Layer
                id={`quiz-accepted-area-fill-${question.id}`}
                type="fill"
                paint={{
                  'fill-color': '#075ed1',
                  'fill-opacity': 0.14,
                }}
              />
              <Layer
                id={`quiz-accepted-area-outline-${question.id}`}
                type="line"
                paint={{
                  'line-color': '#075ed1',
                  'line-width': 3,
                  'line-dasharray': [3, 2],
                }}
              />
            </Source>
          )}
          {coordinates && (
            <Marker
              longitude={coordinates[0]}
              latitude={coordinates[1]}
              anchor="bottom"
              style={{ width: 48, height: 64, zIndex: 10 }}
            >
              <svg
                width="48"
                height="64"
                viewBox="0 0 48 64"
                className="drop-shadow-lg"
                role="img"
                aria-label={t('quiz.placedMarker')}
              >
                <path
                  d="M24 2C12.4 2 3 11.4 3 23c0 15.1 21 39 21 39s21-23.9 21-39C45 11.4 35.6 2 24 2Z"
                  fill="var(--color-focus)"
                  stroke="var(--color-surface)"
                  strokeWidth="4"
                />
                <circle cx="24" cy="23" r="7" fill="var(--color-surface)" />
              </svg>
            </Marker>
          )}
        </Map>
      </div>
      <p className="text-sm font-medium text-muted" aria-live="polite">
        {coordinates
          ? `${t('quiz.placedMarker')}. ${coordinates[1].toFixed(3)}, ${coordinates[0].toFixed(3)}`
          : (question.mapLabel ?? t('quiz.placeMarker'))}
      </p>
    </div>
  )
}

function QuizHint({
  module,
  hint,
  isCheckpointReached,
}: {
  module: LearningModule
  hint: QuizHintDefinition
  isCheckpointReached: (checkpointId: string) => boolean
}) {
  const { t, i18n } = useTranslation('moduleTools')
  const { openImage, openMessage, openModel } = useMediaViewer()
  const isAvailable = hint.requiresCheckpoints.every(isCheckpointReached)
  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })

  if (!isAvailable) {
    return (
      <p className="rounded-xl bg-canvas p-3 text-sm text-muted">
        <strong>{t('quiz.hintUnavailable')}</strong>
        {hint.unavailableKey && `: ${translate(hint.unavailableKey)}`}
      </p>
    )
  }

  if (hint.content.type === 'text') {
    return (
      <p className="rounded-xl border border-pine bg-canvas p-3 text-sm">
        {translate(hint.content.textKey)}
      </p>
    )
  }

  return (
    <button
      type="button"
      className="button-secondary"
      onClick={(event) => {
        const origin = event.currentTarget
        const hintContent = hint.content
        if (hintContent.type === 'image') {
          const image = hintContent.media
          openImage(
            {
              title: translate(image.viewer?.title ?? image.alt ?? 'quiz.hint'),
              description: image.viewer
                ? translate(image.viewer.description)
                : '',
              alt: image.viewer
                ? translate(image.viewer.alt)
                : image.alt
                  ? translate(image.alt)
                  : '',
              src: image.src,
              hotspots: translateMediaHotspots(image.hotspots, translate),
            },
            { origin },
          )
        } else if (hintContent.type === 'message') {
          openMessage(
            translateMessageViewerContent(hintContent.media.content, translate),
            { origin },
          )
        } else if (hintContent.type === 'model') {
          const content = hintContent.media.content
          openModel(
            {
              ...content,
              title: translate(content.title),
              description: content.description
                ? translate(content.description)
                : undefined,
              hotspots: translateMediaHotspots(content.hotspots, translate),
            },
            { origin },
          )
        }
      }}
    >
      {t('quiz.openHint')}
    </button>
  )
}

export function Quiz({
  module,
  title,
  attemptLabel,
  questions,
  onComplete,
  isCheckpointReached,
  passingScore,
}: QuizProps) {
  const { t } = useTranslation('moduleTools')
  const randomizedQuestions = useMemo(
    () => questions.map(randomizeQuestionAnswers),
    [questions],
  )
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState<QuizAnswer | null>(() =>
    initialAnswer(randomizedQuestions[0]!),
  )
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<QuizQuestionResult[]>([])
  const question = randomizedQuestions[questionIndex]
  const progressQuestion = Math.min(
    questionIndex + 1,
    randomizedQuestions.length,
  )
  const answeredQuestions = results.length
  const currentCorrect =
    submitted && answer && question
      ? isQuizAnswerCorrect(question, answer)
      : false

  useEffect(() => {
    if (import.meta.env.VITE_ENVIRONMENT !== 'development' || !question) {
      return
    }
    toast(
      (currentToast) => (
        <div className="flex items-center gap-3">
          <span>Dev Mode Only — Answer: {getDevelopmentAnswer(question)}</span>
          <button
            type="button"
            className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            aria-label="Dismiss development answer"
            onClick={() => toast.dismiss(currentToast.id)}
          >
            ×
          </button>
        </div>
      ),
      {
        id: 'quiz-dev-answer',
        duration: 16_000,
        toasterId: NOTIFICATION_TOASTER_ID,
      },
    )
  }, [question])

  const submit = () => {
    if (!question || !answer || !isAnswered(answer, question) || submitted)
      return
    const isCorrect = isQuizAnswerCorrect(question, answer)
    setSubmitted(true)
    setResults((current) => [
      ...current,
      { questionId: question.id, isCorrect },
    ])
  }

  const goNext = () => {
    if (!submitted) return
    if (questionIndex < randomizedQuestions.length - 1) {
      const nextIndex = questionIndex + 1
      setQuestionIndex(nextIndex)
      setAnswer(initialAnswer(randomizedQuestions[nextIndex]!))
      setSubmitted(false)
      return
    }
    const correct = results.filter((result) => result.isCorrect).length
    const percentage = randomizedQuestions.length
      ? correct / randomizedQuestions.length
      : 0
    onComplete({
      questionResults: results,
      correct,
      total: randomizedQuestions.length,
      percentage,
      passed: percentage >= passingScore,
    })
  }

  const buttonLabel = useMemo(
    () =>
      questionIndex === randomizedQuestions.length - 1
        ? t('quiz.finish')
        : t('quiz.next'),
    [questionIndex, randomizedQuestions.length, t],
  )

  if (!question) return null
  const isCompactQuestion =
    question.type === 'multipleChoice' ||
    question.type === 'trueFalse' ||
    question.type === 'selectAll' ||
    question.type === 'shortAnswer' ||
    question.type === 'ordering'

  return (
    <section
      className={`panel quiz-stage space-y-4 md:space-y-5 ${
        isCompactQuestion ? 'mx-auto max-w-3xl' : 'w-full'
      }`}
    >
      <div className="quiz-stage__context">
        <h1 id="quiz-title" className="truncate" title={title}>
          {title}
        </h1>
        <span className="shrink-0 text-sm text-muted">{attemptLabel}</span>
      </div>
      <div className="quiz-progress flex items-center gap-3 text-sm font-semibold text-pine">
        <span>
          {t('quiz.questionProgress', {
            current: progressQuestion,
            total: randomizedQuestions.length,
          })}
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-pine transition-[width]"
            style={{
              width: `${(answeredQuestions / randomizedQuestions.length) * 100}%`,
            }}
          />
        </div>
        <span>
          {Math.round((answeredQuestions / randomizedQuestions.length) * 100)}%
        </span>
      </div>
      <div className="grid gap-4">
        <div className="min-w-0 space-y-4">
          <fieldset className="space-y-4">
            <legend className="text-2xl font-semibold">
              {question.prompt}
            </legend>
            <QuestionInput
              question={question}
              answer={answer}
              onAnswer={setAnswer}
              disabled={submitted}
              revealAcceptedArea={submitted && currentCorrect}
            />
          </fieldset>
          {question.hint && (
            <QuizHint
              module={module}
              hint={question.hint}
              isCheckpointReached={isCheckpointReached}
            />
          )}
          <div aria-live="polite">
            {submitted && (
              <p
                className={`rounded-xl p-3 font-semibold ${
                  currentCorrect
                    ? 'bg-green-50 text-green-800'
                    : 'bg-red-50 text-red-800'
                }`}
              >
                {currentCorrect
                  ? question.correctFeedback
                  : question.incorrectFeedback}
              </p>
            )}
          </div>
        </div>
        <div className="quiz-actions grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="button-secondary w-full"
            disabled={submitted || !isAnswered(answer, question)}
            onClick={submit}
          >
            {t('quiz.submit')}
          </button>
          <button
            type="button"
            className="button w-full"
            disabled={!submitted}
            onClick={goNext}
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </section>
  )
}
