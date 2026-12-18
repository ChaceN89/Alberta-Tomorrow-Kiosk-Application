/**
  File: ModuleSectionNav.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show always-labeled module destinations for module index and overview surfaces.

  Usage:
  - Place above quiz and fieldwork lists, or anywhere stable labeled navigation is preferred.

  Notes:
  - Desktop controls wrap naturally; mobile keeps the same full-label links.
 */
// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { TentIcon } from '@/components/icons/TentIcon'
import { JournalIcon } from '@/components/icons/JournalIcon'
import { useJournal } from '@/journal/context/useJournal'
import { getModuleSections } from '@/modules/moduleSections'
import type { ModuleSectionId } from '@/modules/moduleSections'
import type { LearningModule } from '@/modules/types'
import { ObjectiveControlAttention } from '@/objectives/components/ObjectiveControlAttention'
import { useModuleObjectiveGuide } from '@/objectives/useModuleObjectiveGuide'
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'
import { ModuleSectionIcon } from './ModuleSectionIcon'

type ModuleSectionNavProps = {
  module: LearningModule
  current?: ModuleSectionId
  showModuleTitle?: boolean
}

export function ModuleSectionNav({
  module,
  current,
  showModuleTitle = true,
}: ModuleSectionNavProps) {
  const { t, i18n } = useTranslation('global')
  const { t: tJournal } = useTranslation('journal')
  const { openJournal } = useJournal()
  const moduleTitle = i18n.t(module.titleKey, {
    ns: module.translationNamespace,
    defaultValue: module.titleKey,
  })
  const objectiveGuide = useModuleObjectiveGuide(module)
  const areObjectivesVisible = useObjectivesVisible()
  const objectiveSection =
    objectiveGuide?.destination?.type === 'explore'
      ? 'explore'
      : objectiveGuide?.destination?.type === 'fieldwork'
        ? 'fieldwork'
        : objectiveGuide?.destination?.type === 'quiz'
          ? 'quizzes'
          : objectiveGuide?.destination?.type

  return (
    <nav aria-label={t('sections.label')} className="space-y-2">
      {showModuleTitle && (
        <p className="text-lg font-bold text-pine">{moduleTitle}</p>
      )}
      <ul className="flex flex-wrap gap-3">
        <li>
          <Link to="/base-camp" className="button-secondary relative gap-2">
            <TentIcon className="size-5" />
            {t('navigation.baseCamp')}
          </Link>
        </li>
        <li>
          <button
            type="button"
            className="button-secondary relative gap-2"
            onClick={() => openJournal(module.id)}
          >
            <JournalIcon className="size-5" />
            {tJournal('open')}
          </button>
        </li>
        {getModuleSections(module).map((section) => {
          const sectionLabel = t(`sections.${section.id}`)
          const isObjectiveDestination =
            areObjectivesVisible && objectiveSection === section.id
          return (
            <li key={section.id}>
              <Link
                to={section.path}
                className={`${section.id === current ? 'button' : 'button-secondary'} relative gap-2`}
                aria-current={section.id === current ? 'page' : undefined}
              >
                <ModuleSectionIcon section={section.id} />
                {sectionLabel}
                {isObjectiveDestination && <ObjectiveControlAttention />}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
