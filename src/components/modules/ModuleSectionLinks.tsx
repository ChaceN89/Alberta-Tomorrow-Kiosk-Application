/**
  File: ModuleSectionLinks.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the expedition's name and buttons for every part of it so players can move between them.

  Usage:
  - Place at the top of any expedition page and pass the section it belongs to.

  Notes:
  - The current section is highlighted and marked with aria-current.
  - Only sections the module defines appear; locked ones are still reachable and explain their lock.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { getModuleSections } from '@/modules/moduleSections'
import type { ModuleSectionId } from '@/modules/moduleSections'
import type { LearningModule } from '@/modules/types'
import { ModuleSectionIcon } from './ModuleSectionIcon'

type ModuleSectionLinksProps = {
  module: LearningModule
  current?: ModuleSectionId
}

export function ModuleSectionLinks({
  module,
  current,
}: ModuleSectionLinksProps) {
  const { t, i18n } = useTranslation('global')
  const moduleTitle = i18n.t(module.titleKey, {
    ns: module.translationNamespace,
    defaultValue: module.titleKey,
  })

  return (
    <nav aria-label={t('sections.label')} className="space-y-2">
      <p className="font-semibold text-pine">{moduleTitle}</p>
      <ul className="flex flex-wrap gap-3">
        {getModuleSections(module).map((section) => (
          <li key={section.id}>
            <Link
              to={section.path}
              className={`${section.id === current ? 'button' : 'button-secondary'} gap-2`}
              aria-current={section.id === current ? 'page' : undefined}
            >
              <ModuleSectionIcon section={section.id} />
              {t(`sections.${section.id}`)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
