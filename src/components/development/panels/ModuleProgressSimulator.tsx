/**
  File: ModuleProgressSimulator.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Simulate objective, map, activity, fieldwork, and quiz progress for one module.

  Usage:
  - Rendered in the selected module's development detail panel.

  Notes:
  - Every action uses the same saved checkpoint and quiz-result systems as learner flows.
 */

// React
import { useState, type ReactNode } from 'react'

// Application code
import { getInnerCheckpointIds } from '@/mapping/hotspots/hotspotProgress'
import type { ObjectiveDefinition } from '@/objectives'
import { useModuleObjectives } from '@/objectives'
import type { LearningModule } from '@/modules/types'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useExpeditionProgressDevTools } from '@/save-data/expedition-progress/development/useExpeditionProgressDevTools'
import {
  useQuizResults,
  useQuizResultsDevTools,
} from '@/save-data/quiz-results'
import { useCheckpointLabels } from '@/components/modules/useCheckpointLabels'
import { useTranslation } from 'react-i18next'

function getObjectiveCheckpoints(
  module: LearningModule,
  objective: ObjectiveDefinition,
): string[] {
  if (objective.condition?.type === 'checkpoint') {
    return [objective.condition.checkpointId]
  }
  if (objective.condition?.type === 'checkpoints') {
    return [...objective.condition.checkpointIds]
  }
  if (objective.condition?.type === 'entry') {
    return [
      ...(module.journalEntries[objective.condition.entryId]
        ?.requiredCheckpoints ?? []),
    ]
  }
  if (objective.condition?.type === 'quiz') {
    const quizId = objective.condition.quizId
    const checkpoint = module.quizzes?.find(
      (quiz) => quiz.id === quizId,
    )?.passCheckpointId
    return checkpoint ? [checkpoint] : []
  }
  return (objective.children ?? []).flatMap((child) =>
    child.required === false ? [] : getObjectiveCheckpoints(module, child),
  )
}

function SimulatorGroup({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <details className="rounded-xl border border-line">
      <summary className="cursor-pointer px-3 py-3 font-semibold">
        {title}
      </summary>
      <div className="space-y-3 border-t border-line p-3">{children}</div>
    </details>
  )
}

function CheckpointControl({
  label,
  checkpointId,
  module,
}: {
  label: string
  checkpointId: string
  module: LearningModule
}) {
  const { isCheckpointReached } = useExpeditionProgress()
  const { setCheckpointReached } = useExpeditionProgressDevTools()
  const reached = isCheckpointReached(module.id, checkpointId)

  return (
    <button
      type="button"
      className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm ${
        reached ? 'bg-canvas text-pine' : 'bg-surface text-ink'
      }`}
      aria-pressed={reached}
      onClick={() => setCheckpointReached(module.id, checkpointId, !reached)}
    >
      <span className="min-w-0">
        <strong className="block">{label}</strong>
        <span className="block break-all text-xs text-muted">
          {checkpointId}
        </span>
      </span>
      <span aria-hidden="true">{reached ? '✓' : '○'}</span>
    </button>
  )
}

function QuizSimulator({
  module,
  quiz,
}: {
  module: LearningModule
  quiz: NonNullable<LearningModule['quizzes']>[number]
}) {
  const [grade, setGrade] = useState(100)
  const { getLatest, getBest } = useQuizResults()
  const { recordSimulatedResult, clearResult } = useQuizResultsDevTools()
  const { setCheckpointReached } = useExpeditionProgressDevTools()
  const { isCheckpointReached } = useExpeditionProgress()
  const latest = getLatest(module.id, quiz.id)
  const best = getBest(module.id, quiz.id)

  const simulate = async (percentage: number) => {
    const total = quiz.questions.length
    const correct = Math.round((percentage / 100) * total)
    const passed = correct / total >= quiz.passingScore
    await recordSimulatedResult(module.id, quiz.id, {
      total,
      correct,
      passed,
      questionResults: Object.fromEntries(
        quiz.questions.map((question, index) => [question.id, index < correct]),
      ),
    })
    setCheckpointReached(module.id, quiz.passCheckpointId, passed)
  }

  return (
    <div className="space-y-3 rounded-xl bg-canvas p-3">
      <div>
        <strong>{quiz.id}</strong>
        <p className="text-xs text-muted">
          Pass: {Math.round(quiz.passingScore * 100)}% · Latest:{' '}
          {latest ? `${Math.round(latest.percentage)}%` : 'none'} · Best:{' '}
          {best ? `${Math.round(best.percentage)}%` : 'none'}
        </p>
      </div>
      <label className="block text-sm font-semibold">
        Grade
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={grade}
          className="mt-1 w-full"
          onChange={(event) => setGrade(Number(event.currentTarget.value))}
        />
        <span>{grade}%</span>
      </label>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          className="button-secondary dev-module-button"
          onClick={() => void simulate(grade)}
        >
          Set grade
        </button>
        <button
          type="button"
          className="button-secondary dev-module-button"
          onClick={() => void simulate(Math.floor(Math.random() * 101))}
        >
          Random result
        </button>
        <button
          type="button"
          className="button dev-module-button"
          onClick={() => void simulate(100)}
        >
          Pass quiz
        </button>
        <button
          type="button"
          className="button-danger dev-module-button"
          onClick={() => {
            void clearResult(module.id, quiz.id)
            setCheckpointReached(module.id, quiz.passCheckpointId, false)
          }}
        >
          Clear result
        </button>
      </div>
      <p className="text-xs text-muted">
        Pass checkpoint:{' '}
        {isCheckpointReached(module.id, quiz.passCheckpointId)
          ? 'reached'
          : 'not reached'}
      </p>
    </div>
  )
}

export function ModuleProgressSimulator({
  module,
}: {
  module: LearningModule
}) {
  const objectiveState = useModuleObjectives(module)
  const { i18n } = useTranslation()
  const getLabel = useCheckpointLabels(module)
  const { setCheckpointReached } = useExpeditionProgressDevTools()
  const current = objectiveState.current
  const currentCheckpoints = current
    ? getObjectiveCheckpoints(module, current.objective)
    : []
  const activityCheckpoints = module.activityInfo?.progressCheckpoints ?? []

  const completeCheckpointList = (checkpointIds: readonly string[]) => {
    checkpointIds.forEach((checkpointId) =>
      setCheckpointReached(module.id, checkpointId, true),
    )
  }

  return (
    <section className="space-y-3 border-t border-line pt-3">
      <div>
        <h2 className="font-semibold">Module simulator</h2>
        <p className="text-sm text-muted">
          Advance objectives or set exact saved checkpoints and quiz results.
        </p>
      </div>

      <SimulatorGroup title="Current objective">
        {current ? (
          <>
            <div>
              <strong>
                {i18n.t(current.objective.titleKey, {
                  ns: module.translationNamespace,
                  lng: 'en',
                  defaultValue: current.objective.titleKey,
                })}
              </strong>
              <p className="text-xs text-muted">
                {current.destination
                  ? `${current.destination.type} destination`
                  : 'Derived completion objective'}
              </p>
            </div>
            <button
              type="button"
              className="button w-full"
              onClick={() => completeCheckpointList(currentCheckpoints)}
            >
              Complete current objective
            </button>
            <div className="space-y-1">
              {currentCheckpoints.map((id) => (
                <CheckpointControl
                  key={id}
                  label={getLabel(id)}
                  checkpointId={id}
                  module={module}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-muted">No incomplete objective.</p>
        )}
      </SimulatorGroup>

      {module.map && (
        <SimulatorGroup
          title={`Map · ${module.map.studyAreas.length} study areas`}
        >
          {module.map.studyAreas.map((area) => {
            const pois = module.map!.pois.filter(
              (poi) => !area.poiIds || area.poiIds.includes(poi.id),
            )
            const mapCheckpointIds = [
              ...pois.flatMap((poi) =>
                poi.poiSelectedCheckpointId
                  ? [
                      poi.poiSelectedCheckpointId,
                      ...(poi.additionalCompletionCheckpoints ?? []),
                    ]
                  : [],
              ),
              ...(area.hotspots ?? []).flatMap((marker) => [
                marker.checkpointId,
                ...getInnerCheckpointIds(marker.action),
              ]),
              ...(area.layers ?? []).flatMap((layer) =>
                [
                  layer.checkpoints?.onShow,
                  layer.checkpoints?.onInspect,
                ].filter((id): id is string => Boolean(id)),
              ),
            ]
            return (
              <details key={area.id} className="rounded-lg bg-canvas">
                <summary className="cursor-pointer p-3 font-semibold">
                  {i18n.t(area.titleKey, {
                    ns: module.translationNamespace,
                    lng: 'en',
                    defaultValue: area.titleKey,
                  })}
                </summary>
                <div className="space-y-2 p-3 pt-0">
                  <button
                    type="button"
                    className="button-secondary w-full"
                    onClick={() => completeCheckpointList(mapCheckpointIds)}
                  >
                    Complete study area
                  </button>
                  {mapCheckpointIds.map((id) => (
                    <CheckpointControl
                      key={id}
                      label={getLabel(id)}
                      checkpointId={id}
                      module={module}
                    />
                  ))}
                </div>
              </details>
            )
          })}
        </SimulatorGroup>
      )}

      {module.activityPage && (
        <SimulatorGroup title="Activity">
          <button
            type="button"
            className="button-secondary w-full"
            onClick={() => completeCheckpointList(activityCheckpoints)}
          >
            Complete activity
          </button>
          {activityCheckpoints.map((id) => (
            <CheckpointControl
              key={id}
              label={getLabel(id)}
              checkpointId={id}
              module={module}
            />
          ))}
        </SimulatorGroup>
      )}

      {(module.fieldwork?.length ?? 0) > 0 && (
        <SimulatorGroup title="Fieldwork">
          {module.fieldwork?.map((entry) => (
            <div key={entry.id} className="space-y-2 rounded-lg bg-canvas p-3">
              <strong>{entry.id}</strong>
              {entry.completionCheckpointId && (
                <CheckpointControl
                  label="Complete fieldwork"
                  checkpointId={entry.completionCheckpointId}
                  module={module}
                />
              )}
            </div>
          ))}
        </SimulatorGroup>
      )}

      {(module.quizzes?.length ?? 0) > 0 && (
        <SimulatorGroup title="Quizzes">
          {module.quizzes?.map((quiz) => (
            <QuizSimulator key={quiz.id} module={module} quiz={quiz} />
          ))}
        </SimulatorGroup>
      )}
    </section>
  )
}
