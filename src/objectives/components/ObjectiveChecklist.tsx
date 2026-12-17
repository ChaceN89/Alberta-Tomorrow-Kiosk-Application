/**
  File: ObjectiveChecklist.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show a module's objective tree with completion and current-step states.

  Usage:
  - Rendered on the module overview above its destination launcher.

  Notes:
  - The checklist reads the objective engine only; completion is never stored here.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { LearningModule } from '@/modules/types'
import type { ObjectiveEvaluation } from '../evaluateObjectives'
import { useModuleObjectives } from '../useModuleObjectives'

type ObjectiveChecklistProps = {
  module: LearningModule
}

function ObjectiveItem({
  item,
  currentId,
  translate,
}: {
  item: ObjectiveEvaluation
  currentId?: string
  translate: (key: string) => string
}) {
  const { t } = useTranslation('global')
  const isCurrent = currentId === item.definition.id
  const completedRequired = item.children.filter(
    (child) => child.isRequired && child.isComplete,
  ).length
  const requiredChildren = item.children.filter(
    (child) => child.isRequired,
  ).length

  return (
    <li aria-current={isCurrent ? 'step' : undefined}>
      <div
        className={`flex min-h-11 items-start gap-3 rounded-lg px-3 py-2 ${
          isCurrent ? 'bg-canvas' : ''
        }`}
      >
        <span
          className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
            item.isComplete
              ? 'border-pine bg-pine text-surface'
              : isCurrent
                ? 'border-focus bg-surface text-focus'
                : 'border-line bg-surface text-muted'
          }`}
          aria-hidden="true"
        >
          {item.isComplete ? '✓' : isCurrent ? '!' : '·'}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <strong>{translate(item.definition.titleKey)}</strong>
            {!item.isRequired && (
              <span className="text-xs font-semibold text-muted">
                {t('objectives.optional')}
              </span>
            )}
          </div>
          {item.definition.descriptionKey && (
            <p className="text-sm text-muted">
              {translate(item.definition.descriptionKey)}
            </p>
          )}
          {requiredChildren > 0 && (
            <p className="mt-1 text-xs font-semibold text-pine">
              {t('objectives.progress', {
                completed: completedRequired,
                total: requiredChildren,
              })}
            </p>
          )}
        </div>
      </div>
      {item.children.length > 0 && (
        <ul className="ms-6 space-y-1 border-s border-line ps-3">
          {item.children.map((child) => (
            <ObjectiveItem
              key={child.definition.id}
              item={child}
              currentId={currentId}
              translate={translate}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

export function ObjectiveChecklist({ module }: ObjectiveChecklistProps) {
  const { t } = useTranslation('global')
  const { i18n } = useTranslation()
  const state = useModuleObjectives(module)

  if (state.items.length === 0) return null

  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })

  return (
    <section
      className="panel space-y-3"
      aria-labelledby="module-objectives-title"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="module-objectives-title" className="text-xl">
          {t('objectives.title')}
        </h2>
        <span className="text-sm font-semibold text-pine">
          {t('objectives.progress', {
            completed: state.completed,
            total: state.total,
          })}
        </span>
      </div>
      <ul className="space-y-1">
        {state.items.map((item) => (
          <ObjectiveItem
            key={item.definition.id}
            item={item}
            currentId={state.current?.objective.id}
            translate={translate}
          />
        ))}
      </ul>
    </section>
  )
}
