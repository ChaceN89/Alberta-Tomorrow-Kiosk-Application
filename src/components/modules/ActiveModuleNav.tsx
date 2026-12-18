/**
  File: ActiveModuleNav.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show Base Camp and active-module destinations in a responsive icon-first rail.

  Usage:
  - Place at the top of an active module page and pass the current section.

  Notes:
  - Desktop labels expand on hover/focus; mobile uses a full-label drawer.
  - The current section is highlighted and marked with aria-current.
  - Only sections the module defines appear; locked ones are still reachable and explain their lock.
 */

// React
import { useId, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { getModuleSections } from '@/modules/moduleSections'
import type { ModuleSectionId } from '@/modules/moduleSections'
import type { LearningModule } from '@/modules/types'
import { ObjectiveControlAttention } from '@/objectives/components/ObjectiveControlAttention'
import { useModuleObjectiveGuide } from '@/objectives/useModuleObjectiveGuide'
import { TentIcon } from '@/components/icons/TentIcon'
import { JournalIcon } from '@/components/icons/JournalIcon'
import { CurrentExpeditionDropdown } from '@/components/layout/CurrentExpeditionDropdown'
import { Tooltip } from '@/components/shared/Tooltip'
import { useJournal } from '@/journal/context/useJournal'
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'
import { ModuleSectionIcon } from './ModuleSectionIcon'

type ActiveModuleNavProps = {
  module: LearningModule
  current?: ModuleSectionId
  showModuleTitle?: boolean
}

export function ActiveModuleNav({
  module,
  current,
  showModuleTitle = true,
}: ActiveModuleNavProps) {
  const { t, i18n } = useTranslation('global')
  const { t: tJournal } = useTranslation('journal')
  const { openJournal } = useJournal()
  const areObjectivesVisible = useObjectivesVisible()
  const [isOpen, setIsOpen] = useState(false)
  const drawerId = useId()
  const moduleTitle = i18n.t(module.titleKey, {
    ns: module.translationNamespace,
    defaultValue: module.titleKey,
  })
  const objectiveGuide = useModuleObjectiveGuide(module)
  const objectiveSection =
    objectiveGuide?.destination?.type === 'explore'
      ? 'explore'
      : objectiveGuide?.destination?.type === 'fieldwork'
        ? 'fieldwork'
        : objectiveGuide?.destination?.type === 'quiz'
          ? 'quizzes'
          : objectiveGuide?.destination?.type

  const links = getModuleSections(module).map((section) => {
    const isObjectiveDestination =
      areObjectivesVisible && objectiveSection === section.id
    const sectionLabel = t(`sections.${section.id}`)
    const tooltipLabel = t(`activeModuleNav.${section.id}`)

    return (
      <li key={section.id} className="active-module-nav__item">
        <Tooltip text={tooltipLabel}>
          <Link
            to={section.path}
            className={`active-module-nav__link ${section.id === current ? 'button' : 'button-secondary'}`}
            aria-current={section.id === current ? 'page' : undefined}
            aria-label={
              isObjectiveDestination
                ? t('objectiveGuide.sectionTarget', {
                    section: sectionLabel,
                  })
                : tooltipLabel
            }
            onClick={() => setIsOpen(false)}
          >
            <ModuleSectionIcon
              section={section.id}
              className="size-6 shrink-0"
            />
            {isObjectiveDestination && <ObjectiveControlAttention />}
          </Link>
        </Tooltip>
      </li>
    )
  })

  return (
    <nav
      aria-label={t('sections.label')}
      className="active-module-nav space-y-2"
    >
      {showModuleTitle && (
        <p className="font-semibold text-pine">{moduleTitle}</p>
      )}
      <button
        type="button"
        className="active-module-nav__menu button-secondary"
        aria-expanded={isOpen}
        aria-controls={drawerId}
        aria-label={t(
          isOpen ? 'activeModuleNav.closeMenu' : 'activeModuleNav.openMenu',
        )}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span aria-hidden="true" className="text-2xl leading-none">
          {isOpen ? '×' : '☰'}
        </span>
      </button>
      <ul className="active-module-nav__desktop">
        <li className="active-module-nav__item">
          <Tooltip text={t('navigation.baseCamp')}>
            <Link
              to="/base-camp"
              className="active-module-nav__link button-secondary"
              aria-label={t('navigation.baseCamp')}
            >
              <TentIcon className="size-6 shrink-0" />
            </Link>
          </Tooltip>
        </li>
        <li className="active-module-nav__item">
          <Tooltip text={tJournal('openLabel')}>
            <button
              type="button"
              className="active-module-nav__link button-secondary"
              aria-label={tJournal('openLabel')}
              onClick={() => openJournal(module.id)}
            >
              <JournalIcon className="size-6 shrink-0" />
            </button>
          </Tooltip>
        </li>
        <li className="active-module-nav__expedition-menu">
          <CurrentExpeditionDropdown />
        </li>
        {links}
      </ul>
      <div id={drawerId} className="active-module-nav__drawer" hidden={!isOpen}>
        <ul className="space-y-2">
          <li>
            <Link
              to="/base-camp"
              className="button-secondary w-full justify-start gap-3"
              onClick={() => setIsOpen(false)}
            >
              <TentIcon className="size-6" />
              {t('navigation.baseCamp')}
            </Link>
          </li>
          <li>
            <button
              type="button"
              className="button-secondary w-full justify-start gap-3"
              onClick={() => {
                openJournal(module.id)
                setIsOpen(false)
              }}
            >
              <JournalIcon className="size-6" />
              {tJournal('openLabel')}
            </button>
          </li>
          <li>
            <CurrentExpeditionDropdown variant="drawer" />
          </li>
          {getModuleSections(module).map((section) => {
            const sectionLabel = t(`sections.${section.id}`)
            return (
              <li key={section.id}>
                <Link
                  to={section.path}
                  className={`${section.id === current ? 'button' : 'button-secondary'} w-full justify-start gap-3`}
                  aria-current={section.id === current ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <ModuleSectionIcon section={section.id} />
                  {sectionLabel}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
