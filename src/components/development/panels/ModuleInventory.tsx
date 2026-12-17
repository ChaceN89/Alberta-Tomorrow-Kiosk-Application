/**
  File: ModuleInventory.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List every configured component of one learning module for development inspection.

  Usage:
  - Rendered below the selected module's progress controls.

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
import type { ObjectiveDefinition } from '@/objectives'
import {
  getModuleExplorePath,
  getModuleFieldworkPath,
  getModuleQuizPath,
} from '@/modules/routes'
import type { LearningModule } from '@/modules/types'

function countObjectives(items: readonly ObjectiveDefinition[]): number {
  return items.reduce(
    (count, item) => count + 1 + countObjectives(item.children ?? []),
    0,
  )
}

function InventoryGroup({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="rounded-xl border border-line p-3">
      <h3 className="mb-2 text-sm font-semibold text-pine">{title}</h3>
      {children}
    </section>
  )
}

export function ModuleInventory({ module }: { module: LearningModule }) {
  const { i18n } = useTranslation()
  const translate = (key: string) =>
    i18n.t(key, {
      ns: module.translationNamespace,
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
        <h2 className="font-semibold">Module components</h2>
        <p className="text-sm text-muted">
          {module.checkpoints.length} checkpoints ·{' '}
          {countObjectives(module.objectives?.items ?? [])} objectives
        </p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <InventoryGroup title={`Map (${areas.length} study areas)`}>
          {module.map ? (
            <>
              <Link
                className="text-sm font-semibold text-pine underline"
                to={getModuleExplorePath(module.id)}
              >
                Open map
              </Link>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {areas.map((area) => (
                  <li key={area.id}>
                    {translate(area.titleKey)} ·{' '}
                    {area.poiIds?.length ?? pois.length} POIs ·{' '}
                    {area.hotspots?.length ?? 0} hotspots ·{' '}
                    {area.layers?.length ?? 0} layers ·{' '}
                    {area.objects?.length ?? 0} objects
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted">No map configured.</p>
          )}
        </InventoryGroup>
        <InventoryGroup
          title={`Map content (${pois.length + hotspots.length + layers.length + objects.length})`}
        >
          <p className="text-sm text-muted">
            {pois.length} POIs · {hotspots.length} hotspots · {layers.length}{' '}
            layers · {objects.length} 3D objects
          </p>
        </InventoryGroup>
        <InventoryGroup title={`Quizzes (${module.quizzes?.length ?? 0})`}>
          <ul className="space-y-1 text-sm">
            {(module.quizzes ?? []).map((quiz) => (
              <li key={quiz.id}>
                <Link
                  className="font-semibold text-pine underline"
                  to={getModuleQuizPath(module.id, quiz.id)}
                >
                  {translate(quiz.titleKey)}
                </Link>
              </li>
            ))}
            {(module.quizzes?.length ?? 0) === 0 && (
              <li className="text-muted">None configured.</li>
            )}
          </ul>
        </InventoryGroup>
        <InventoryGroup title={`Fieldwork (${module.fieldwork?.length ?? 0})`}>
          <ul className="space-y-1 text-sm">
            {(module.fieldwork ?? []).map((entry) => (
              <li key={entry.id}>
                <Link
                  className="font-semibold text-pine underline"
                  to={getModuleFieldworkPath(module.id, entry.id)}
                >
                  {translate(entry.titleKey)}
                </Link>
              </li>
            ))}
            {(module.fieldwork?.length ?? 0) === 0 && (
              <li className="text-muted">None configured.</li>
            )}
          </ul>
        </InventoryGroup>
        <InventoryGroup
          title={`Journal (${Object.keys(module.journalEntries).length} entries)`}
        >
          <ul className="space-y-1 text-sm text-muted">
            {Object.keys(module.journalEntries).map((entryId) => (
              <li key={entryId}>{entryId}</li>
            ))}
          </ul>
        </InventoryGroup>
        <InventoryGroup title="Activity and objectives">
          <p className="text-sm text-muted">
            {module.activityPage ? 'Activity configured' : 'No activity'} ·{' '}
            {module.objectives
              ? `${module.objectives.order} objective order`
              : 'No objectives'}
          </p>
        </InventoryGroup>
      </div>
    </section>
  )
}
