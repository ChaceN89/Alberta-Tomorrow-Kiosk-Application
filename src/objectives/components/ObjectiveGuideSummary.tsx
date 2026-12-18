/**
  File: ObjectiveGuideSummary.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render the shared learner-facing objective summary on map and app pages.

  Usage:
  - Objective popup surfaces pass the active guide, concise instruction, and close action.

  Notes:
  - Destination icons and labels come from the shared expedition section system.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import { ModuleSectionIcon } from '@/components/modules/ModuleSectionIcon'
import type { ModuleSectionId } from '@/modules/moduleSections'
import type { ObjectiveGuide } from '@/objectives'
import { ObjectiveMarker } from './ObjectiveMarker'

type ObjectiveGuideSummaryProps = {
  guide: ObjectiveGuide
  instruction?: string
  className?: string
  onClose: () => void
}

function getDestinationSection(
  guide: ObjectiveGuide,
): Exclude<ModuleSectionId, 'overview'> {
  switch (guide.destination?.type) {
    case 'activity':
      return 'activity'
    case 'fieldwork':
      return 'fieldwork'
    case 'quiz':
      return 'quizzes'
    default:
      return 'explore'
  }
}

export function ObjectiveGuideSummary({
  guide,
  instruction,
  className = '',
  onClose,
}: ObjectiveGuideSummaryProps) {
  const { t } = useTranslation('global')
  const section = getDestinationSection(guide)

  return (
    <aside
      aria-labelledby="objective-guide-title"
      className={`objective-guide-summary ${className}`}
    >
      <div className="objective-guide-summary__header">
        <ObjectiveMarker as="span" />
        <div className="min-w-0">
          <p className="objective-guide-summary__eyebrow">
            {t('objectiveGuide.current')} –{' '}
            <ModuleSectionIcon section={section} className="size-4" />
            {t(`sections.${section}`)}
          </p>
        </div>
      </div>
      <div className="absolute top-1 right-1">
        <CloseButton label={t('objectiveGuide.close')} onClick={onClose} />
      </div>
      <h2 id="objective-guide-title" className="objective-guide-summary__title">
        {guide.title}
      </h2>
      {instruction && (
        <p className="objective-guide-summary__instruction">{instruction}</p>
      )}
    </aside>
  )
}
