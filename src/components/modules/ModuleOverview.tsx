/**
  File: ModuleOverview.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show reusable module details and navigation before launch.

  Usage:
  - Module shared UI is used by module pages.

  Notes:
  - None.
 */

// React
import { useEffect } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useJournal } from '@/journal/context/useJournal'
import { JournalIcon } from '@/components/icons/JournalIcon'
import { TentIcon } from '@/components/icons/TentIcon'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useModulePreload } from '@/modules/useModulePreload'
import type { LearningModule } from '@/modules/types'
import { ExpeditionPeak, ExpeditionStatusText } from './ExpeditionPeak'
import { ModuleLauncherSections } from './ModuleLauncherSections'

type ModuleOverviewProps = {
  module: LearningModule
}

export function ModuleOverview({ module }: ModuleOverviewProps) {
  const { t } = useTranslation(module.translationNamespace)
  const { t: tHome } = useTranslation('home')
  const { t: tGlobal } = useTranslation('global')
  const { t: tJournal } = useTranslation('journal')
  const { state, preloadModule, isModuleReady } = useModulePreload()
  const { getExpeditionProgress } = useExpeditionProgress()
  const { openJournal } = useJournal()
  const expeditionProgress = getExpeditionProgress(module)
  const isReady = isModuleReady(module.id)
  const hasError = state.moduleId === module.id && state.status === 'error'
  const isPreparing = !isReady && !hasError

  useEffect(() => {
    void preloadModule(module)
  }, [module, preloadModule])

  return (
    <section
      aria-labelledby="module-title"
      aria-busy={isPreparing}
      className="space-y-6"
    >
      <div className="max-w-3xl space-y-4">
        <p className="font-semibold text-pine">{t('category')}</p>
        <h1 id="module-title">{t(module.titleKey)}</h1>
        <p className="text-lg text-muted">{t(module.descriptionKey)}</p>
        <p className="text-muted">{t('overviewDescription')}</p>
      </div>
      {isPreparing && (
        <p role="status" className="text-muted">
          {tGlobal('preload.preparing')}
        </p>
      )}
      {hasError && (
        <div role="alert" className="panel space-y-3">
          <p className="font-semibold">{tGlobal('preload.errorTitle')}</p>
          <p className="text-muted">{tGlobal('preload.errorDescription')}</p>
          <button
            type="button"
            className="button-secondary"
            onClick={() => void preloadModule(module)}
          >
            {tGlobal('preload.retry')}
          </button>
        </div>
      )}
      <div className="panel flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <ExpeditionPeak progress={expeditionProgress} className="size-14" />
          <div>
            <p className="font-medium text-muted">
              {tHome('moduleDuration', { count: module.estimatedMinutes })}
            </p>
            <p className="text-sm font-semibold text-pine">
              <ExpeditionStatusText progress={expeditionProgress} />
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {expeditionProgress.status !== 'notStarted' && (
            <button
              type="button"
              className="button-secondary gap-2"
              onClick={() => openJournal(module.id)}
            >
              <JournalIcon />
              {tJournal('viewJournal')}
            </button>
          )}
          <Link className="button-secondary gap-2" to="/base-camp">
            <TentIcon />
            {tGlobal('navigation.returnHome')}
          </Link>
        </div>
      </div>
      <ModuleLauncherSections module={module} isReady={isReady} />
    </section>
  )
}
