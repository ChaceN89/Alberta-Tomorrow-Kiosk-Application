/**
  File: MissingCheckpointList.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - List the checkpoints a locked destination still needs, by readable name.

  Usage:
  - Rendered by the launcher beside locked destinations and by ModuleDestinationGate.

  Notes:
  - Names come from the module's journal copy through useCheckpointLabels.
  - Locked destination pages use the full list; launcher cards use the compact list.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useCheckpointLabels } from './useCheckpointLabels'

type MissingCheckpointListProps = {
  module: LearningModule
  checkpointIds: readonly string[]
  display?: 'compact' | 'full'
}

export function MissingCheckpointList({
  module,
  checkpointIds,
  display = 'compact',
}: MissingCheckpointListProps) {
  const getLabel = useCheckpointLabels(module)
  const { t, i18n } = useTranslation('global')
  const [isExpanded, setIsExpanded] = useState(false)
  const showAll = display === 'full' || checkpointIds.length <= 5
  const shownIds =
    showAll || isExpanded ? checkpointIds : checkpointIds.slice(0, 4)
  const sectionLabels = {
    map: t('launcher.requirementSections.map'),
    activity: t('launcher.requirementSections.activity'),
    fieldwork: t('launcher.requirementSections.fieldwork'),
    quiz: t('launcher.requirementSections.quiz'),
  }

  return (
    <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
      {shownIds.map((id) => {
        const action = module.checkpointActions?.[id]

        return (
          <li key={id}>
            {action ? (
              <>
                <strong className="font-semibold text-ink">
                  {sectionLabels[action.section]}:
                </strong>{' '}
                {i18n.t(action.instructionKey, {
                  ns: module.translationNamespace,
                  defaultValue: getLabel(id),
                })}
              </>
            ) : (
              getLabel(id)
            )}
          </li>
        )
      })}
      {!showAll && (
        <li className="list-none -ms-5">
          <button
            type="button"
            className="min-h-8 text-left font-semibold text-pine underline decoration-current underline-offset-4 hover:text-pine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((expanded) => !expanded)}
          >
            {isExpanded
              ? t('launcher.fewerRequirements')
              : t('launcher.moreRequirements', {
                  count: checkpointIds.length - 4,
                })}
          </button>
        </li>
      )}
    </ul>
  )
}
