/**
  File: MapExpeditionRailButtons.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Add round rail buttons that leave the map for the expedition overview, fieldwork, and quizzes.

  Usage:
  - Rendered by ExploreMapNavBar inside the left rail when the map belongs to an expedition.

  Notes:
  - The activity button is separate because it also shows the completion reminder.
  - Fieldwork and quizzes open their list, or the item directly when there is only one.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { ModuleSectionIcon } from '@/components/modules/ModuleSectionIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { getModuleSections } from '@/modules/moduleSections'
import type { ModuleSectionId } from '@/modules/moduleSections'
import type { LearningModule } from '@/modules/types'

type MapExpeditionRailButtonsProps = {
  module: LearningModule
}

const railSections: readonly ModuleSectionId[] = [
  'overview',
  'fieldwork',
  'quizzes',
]

export function MapExpeditionRailButtons({
  module,
}: MapExpeditionRailButtonsProps) {
  const { t } = useTranslation('global')

  return (
    <>
      {getModuleSections(module)
        .filter((section) => railSections.includes(section.id))
        .map((section) => (
          <Tooltip
            key={section.id}
            text={t(`sections.${section.id}`)}
            placement="right"
          >
            <Link
              to={section.path}
              className="flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas"
              aria-label={t(`sections.${section.id}`)}
            >
              <ModuleSectionIcon section={section.id} className="size-6" />
            </Link>
          </Tooltip>
        ))}
    </>
  )
}
