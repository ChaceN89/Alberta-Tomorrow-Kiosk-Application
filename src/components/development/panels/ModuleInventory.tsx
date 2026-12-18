/**
  File: ModuleInventory.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 18, 2026

  Description:
  - List every configured component of one learning module for development inspection.

  Usage:
  - Rendered below the selected module's simulator.

  Notes:
  - Developer-only copy stays in English independent of the learner language.
 */

// Localization
import { useTranslation } from 'react-i18next'

// React
import type { ReactNode } from 'react'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useCheckpointLabels } from '@/components/modules/useCheckpointLabels'
import { getInnerCheckpointIds } from '@/mapping/hotspots/hotspotProgress'
import type { ObjectiveDefinition } from '@/objectives'
import {
  getModuleActivityPath,
  getModuleExplorePath,
  getModuleFieldworkPath,
  getModuleQuizPath,
} from '@/modules/routes'
import type {
  LearningModule,
  MapPoiTranslationNamespace,
} from '@/modules/types'
import type { QuizQuestionSetup } from '@/module-tools/quiz-system/quizDefinition'

function countObjectives(items: readonly ObjectiveDefinition[]): number {
  return items.reduce(
    (count, item) => count + 1 + countObjectives(item.children ?? []),
    0,
  )
}

function InventoryGroup({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-line">
      <div className="border-b border-line bg-canvas px-3 py-3">
        <h3 className="font-semibold text-pine">{title}</h3>
        {description && <p className="text-sm text-muted">{description}</p>}
      </div>
      <div className="space-y-3 p-3">{children}</div>
    </section>
  )
}

function CheckpointRows({
  items,
  getLabel,
}: {
  items: readonly {
    id: string
    action: string
  }[]
  getLabel: (checkpointId: string) => string
}) {
  if (items.length === 0) {
    return <p className="text-sm text-muted">No checkpoints.</p>
  }

  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li
          key={`${item.id}:${index}`}
          className="rounded-lg border border-line bg-surface p-2 text-sm"
        >
          <strong className="block">{getLabel(item.id)}</strong>
          <code className="block break-all text-xs text-muted">{item.id}</code>
          <span className="mt-1 block">{item.action}</span>
        </li>
      ))}
    </ul>
  )
}

function QuestionType({ question }: { question: QuizQuestionSetup }) {
  const details =
    question.type === 'multipleChoice'
      ? `Correct option: ${question.correctOptionId}`
      : question.type === 'trueFalse'
        ? `Correct value: ${question.correctValue}`
        : question.type === 'selectAll'
          ? `${question.correctOptionIds.length} correct options`
          : question.type === 'ordering'
            ? `${question.correctOrderIds.length} ordered items`
            : question.type === 'matching'
              ? `${Object.keys(question.correctPairs).length} pairs`
              : question.type === 'mapPlacement'
                ? `Accepted radius: ${question.acceptedRadiusMeters} m`
                : question.type === 'mapLayerSelect'
                  ? `${question.layers.length} preview layers · ${question.correctOptionIds.length} correct options`
                  : 'Accepted answers are localized with the question'

  return (
    <p className="text-xs text-muted">
      {question.type} · {details}
    </p>
  )
}

function ObjectiveList({
  items,
  translate,
}: {
  items: readonly ObjectiveDefinition[]
  translate: (key: string) => string
}) {
  if (items.length === 0) {
    return <p className="text-sm text-muted">No objectives configured.</p>
  }

  return (
    <ol className="space-y-2">
      {items.map((item) => (
        <li key={item.id} className="rounded-lg border border-line p-2">
          <strong className="block">{translate(item.titleKey)}</strong>
          <code className="block text-xs text-muted">{item.id}</code>
          <p className="text-xs text-muted">
            {item.destination?.type ?? 'Derived objective'}
            {item.required === false ? ' · optional' : ''}
          </p>
          {item.children && (
            <div className="mt-2 border-l-2 border-line pl-2">
              <ObjectiveList items={item.children} translate={translate} />
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}

export function ModuleInventory({ module }: { module: LearningModule }) {
  const { i18n } = useTranslation()
  const getCheckpointLabel = useCheckpointLabels(module)
  const translate = (
    key: string,
    namespace: MapPoiTranslationNamespace = module.translationNamespace,
  ) =>
    i18n.t(key, {
      ns: namespace,
      lng: 'en',
      defaultValue: key,
    })
  const areas = module.map?.studyAreas ?? []
  const pois = module.map?.pois ?? []
  const hotspots = areas.flatMap((area) => area.hotspots ?? [])
  const layers = areas.flatMap((area) => area.layers ?? [])
  const objects = areas.flatMap((area) => area.objects ?? [])

  return (
    <section className="space-y-3 border-t border-line pt-3">
      <div>
        <h2 className="font-semibold">Module component tree</h2>
        <p className="text-sm text-muted">
          Expand each component to inspect its configured content, checkpoint
          IDs, and learner action.
        </p>
      </div>
      <div className="space-y-3">
        <InventoryGroup
          title="Map component"
          description={`${areas.length} study areas · ${pois.length} POIs · ${hotspots.length} map markers · ${layers.length} layers · ${objects.length} 3D objects`}
        >
          {module.map ? (
            <>
              <Link
                className="text-sm font-semibold text-pine underline"
                to={getModuleExplorePath(module.id)}
              >
                Open map
              </Link>
              <div className="space-y-3">
                {areas.map((area) => (
                  <details
                    key={area.id}
                    className="rounded-lg border border-line"
                  >
                    <summary className="cursor-pointer bg-canvas p-3 font-semibold">
                      Study area: {translate(area.titleKey)}
                    </summary>
                    <div className="space-y-4 p-3">
                      <p className="text-xs text-muted">ID: {area.id}</p>
                      <div>
                        <h4 className="mb-2 font-semibold">
                          Points of interest
                        </h4>
                        <div className="space-y-2">
                          {pois
                            .filter(
                              (poi) =>
                                !area.poiIds || area.poiIds.includes(poi.id),
                            )
                            .map((poi) => (
                              <div
                                key={poi.id}
                                className="rounded-lg bg-canvas p-2"
                              >
                                <strong>
                                  {translate(poi.titleKey, poi.titleNamespace)}
                                </strong>
                                <code className="block text-xs text-muted">
                                  {poi.id}
                                </code>
                                <CheckpointRows
                                  getLabel={getCheckpointLabel}
                                  items={[
                                    ...(poi.poiSelectedCheckpointId
                                      ? [
                                          {
                                            id: poi.poiSelectedCheckpointId,
                                            action: 'Select this map point.',
                                          },
                                        ]
                                      : []),
                                    ...(
                                      poi.additionalCompletionCheckpoints ?? []
                                    ).map((id) => ({
                                      id,
                                      action:
                                        'Complete the linked interaction in this point.',
                                    })),
                                  ]}
                                />
                              </div>
                            ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="mb-2 font-semibold">Map markers</h4>
                        {(area.hotspots?.length ?? 0) === 0 ? (
                          <p className="text-sm text-muted">
                            No map markers in this area.
                          </p>
                        ) : (
                          area.hotspots?.map((marker) => (
                            <div
                              key={marker.id}
                              className="mb-2 rounded-lg bg-canvas p-2"
                            >
                              <strong>{translate(marker.titleKey)}</strong>
                              <code className="block text-xs text-muted">
                                {marker.id}
                              </code>
                              <CheckpointRows
                                getLabel={getCheckpointLabel}
                                items={[
                                  {
                                    id: marker.checkpointId,
                                    action: `Open this ${marker.action.type} marker.`,
                                  },
                                  ...getInnerCheckpointIds(marker.action).map(
                                    (id) => ({
                                      id,
                                      action:
                                        'Complete the linked interaction inside the marker.',
                                    }),
                                  ),
                                ]}
                              />
                            </div>
                          ))
                        )}
                      </div>
                      <div>
                        <h4 className="mb-2 font-semibold">Layers</h4>
                        {(area.layers?.length ?? 0) === 0 ? (
                          <p className="text-sm text-muted">
                            No layers in this area.
                          </p>
                        ) : (
                          area.layers?.map((layer) => (
                            <div
                              key={layer.id}
                              className="mb-2 rounded-lg bg-canvas p-2"
                            >
                              <strong>
                                {translate(
                                  layer.titleKey,
                                  layer.titleNamespace,
                                )}
                              </strong>
                              <code className="block text-xs text-muted">
                                {layer.id}
                              </code>
                              <CheckpointRows
                                getLabel={getCheckpointLabel}
                                items={[
                                  ...(layer.checkpoints?.onShow
                                    ? [
                                        {
                                          id: layer.checkpoints.onShow,
                                          action: 'Turn this layer on.',
                                        },
                                      ]
                                    : []),
                                  ...(layer.checkpoints?.onInspect
                                    ? [
                                        {
                                          id: layer.checkpoints.onInspect,
                                          action:
                                            'Inspect a feature in this layer.',
                                        },
                                      ]
                                    : []),
                                ]}
                              />
                            </div>
                          ))
                        )}
                      </div>
                      <div>
                        <h4 className="mb-2 font-semibold">3D objects</h4>
                        {(area.objects?.length ?? 0) === 0 ? (
                          <p className="text-sm text-muted">
                            No 3D objects in this area.
                          </p>
                        ) : (
                          <ul className="space-y-1 text-sm">
                            {area.objects?.map((object) => (
                              <li key={object.id}>
                                <strong>{object.id}</strong> · height{' '}
                                {object.heightMeters} m
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-muted">No map configured.</p>
          )}
        </InventoryGroup>

        <InventoryGroup
          title={`Activity component (${module.activityPage ? 1 : 0})`}
        >
          {module.activityPage ? (
            <>
              <Link
                className="font-semibold text-pine underline"
                to={getModuleActivityPath(module.id)}
              >
                Open {translate(module.activityInfo?.titleKey ?? 'activity')}
              </Link>
              <CheckpointRows
                getLabel={getCheckpointLabel}
                items={(module.activityInfo?.progressCheckpoints ?? []).map(
                  (id) => ({
                    id,
                    action: 'Complete the activity interaction.',
                  }),
                )}
              />
            </>
          ) : (
            <p className="text-sm text-muted">No activity configured.</p>
          )}
        </InventoryGroup>

        <InventoryGroup
          title={`Quiz component (${module.quizzes?.length ?? 0})`}
        >
          <div className="space-y-3">
            {(module.quizzes ?? []).map((quiz, quizIndex) => (
              <details key={quiz.id} className="rounded-lg border border-line">
                <summary className="cursor-pointer bg-canvas p-3">
                  <strong>
                    Quiz {quizIndex + 1}: {translate(quiz.titleKey)}
                  </strong>
                  <span className="block text-xs text-muted">{quiz.id}</span>
                </summary>
                <div className="space-y-3 p-3">
                  <Link
                    className="font-semibold text-pine underline"
                    to={getModuleQuizPath(module.id, quiz.id)}
                  >
                    Open quiz
                  </Link>
                  <p className="text-sm text-muted">
                    Pass mark: {Math.round(quiz.passingScore * 100)}%
                  </p>
                  <CheckpointRows
                    getLabel={getCheckpointLabel}
                    items={[
                      ...(quiz.requiresCheckpoints ?? []).map((id) => ({
                        id,
                        action: 'Reach this before the quiz opens.',
                      })),
                      {
                        id: quiz.passCheckpointId,
                        action: 'Pass the quiz.',
                      },
                    ]}
                  />
                  <ol className="space-y-2">
                    {quiz.questions.map((question, questionIndex) => (
                      <li
                        key={question.id}
                        className="rounded-lg bg-canvas p-3"
                      >
                        <strong className="block">
                          Question {questionIndex + 1}
                        </strong>
                        <code className="block text-xs text-muted">
                          {question.id}
                        </code>
                        <p className="mt-1 text-sm">
                          {translate(
                            `quizzes.${quiz.id}.questions.${question.id}.prompt`,
                          )}
                        </p>
                        <QuestionType question={question} />
                        {question.hint && (
                          <div className="mt-2 border-t border-line pt-2">
                            <p className="text-xs font-semibold">
                              Checkpoint hint · {question.hint.content.type}
                            </p>
                            <CheckpointRows
                              getLabel={getCheckpointLabel}
                              items={question.hint.requiresCheckpoints.map(
                                (id) => ({
                                  id,
                                  action: 'Reach this to reveal the hint.',
                                }),
                              )}
                            />
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            ))}
            {(module.quizzes?.length ?? 0) === 0 && (
              <p className="text-sm text-muted">No quizzes configured.</p>
            )}
          </div>
        </InventoryGroup>

        <InventoryGroup
          title={`Fieldwork component (${module.fieldwork?.length ?? 0})`}
        >
          <div className="space-y-2">
            {(module.fieldwork ?? []).map((entry) => (
              <div key={entry.id} className="rounded-lg bg-canvas p-3">
                <Link
                  className="font-semibold text-pine underline"
                  to={getModuleFieldworkPath(module.id, entry.id)}
                >
                  {translate(entry.titleKey)}
                </Link>
                <code className="block text-xs text-muted">{entry.id}</code>
                <CheckpointRows
                  getLabel={getCheckpointLabel}
                  items={[
                    ...(entry.requiresCheckpoints ?? []).map((id) => ({
                      id,
                      action: 'Reach this before fieldwork opens.',
                    })),
                    ...(entry.completionCheckpointId
                      ? [
                          {
                            id: entry.completionCheckpointId,
                            action: 'Complete this fieldwork session.',
                          },
                        ]
                      : []),
                  ]}
                />
              </div>
            ))}
            {(module.fieldwork?.length ?? 0) === 0 && (
              <p className="text-sm text-muted">No fieldwork configured.</p>
            )}
          </div>
        </InventoryGroup>

        <InventoryGroup
          title={`Journal component (${Object.keys(module.journalEntries).length} entries)`}
        >
          <div className="space-y-2">
            {Object.entries(module.journalEntries).map(([entryId, entry]) => (
              <div key={entryId} className="rounded-lg bg-canvas p-3">
                <strong>{entryId}</strong>
                <p className="text-xs text-muted">
                  {entry.media?.length ?? 0} media items
                </p>
                <CheckpointRows
                  getLabel={getCheckpointLabel}
                  items={(entry.requiredCheckpoints ?? []).map((id) => ({
                    id,
                    action: 'Complete this journal requirement.',
                  }))}
                />
              </div>
            ))}
          </div>
        </InventoryGroup>

        <InventoryGroup
          title={`Objective component (${countObjectives(module.objectives?.items ?? [])})`}
          description={
            module.objectives
              ? `${module.objectives.order} flow`
              : 'No objective flow configured.'
          }
        >
          <ObjectiveList
            items={module.objectives?.items ?? []}
            translate={translate}
          />
        </InventoryGroup>
      </div>
    </section>
  )
}
