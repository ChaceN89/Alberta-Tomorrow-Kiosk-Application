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
import { ObjectiveChecklist } from '@/objectives/components/ObjectiveChecklist'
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
  const { getExpeditionProgress, getReachedCheckpoints } =
    useExpeditionProgress()
  const { openJournal } = useJournal()
  const expeditionProgress = getExpeditionProgress(module)
  const foundData = getReachedCheckpoints(module.id).length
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
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,0.8fr)]">
        <div className="max-w-3xl space-y-4">
          <p className="font-semibold text-pine">{t('category')}</p>
          <h1 id="module-title">{t(module.titleKey)}</h1>
          <p className="text-lg text-muted">{t(module.descriptionKey)}</p>
          <p className="text-muted">{t('overviewDescription')}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-2">
            <p className="font-medium text-muted">
              {tHome('moduleDuration', { count: module.estimatedMinutes })}
            </p>
            <p className="text-sm font-semibold text-pine">
              <ExpeditionStatusText
                progress={expeditionProgress}
                showProgress={false}
              />
            </p>
            <p className="text-sm font-semibold text-pine">
              {tGlobal('expedition.dataFoundProgress', {
                found: foundData,
                total: module.checkpoints.length,
              })}
            </p>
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
        <div className="relative overflow-hidden rounded-2xl border border-line bg-canvas p-5 shadow-sm">
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-linear-to-t from-ink/90 to-transparent px-5 pt-16 pb-5">
            <div className="text-surface">
              <p className="text-xs font-bold tracking-wide uppercase">
                {tGlobal('expedition.overviewProgress')}
              </p>
              <p className="text-sm font-semibold">
                {expeditionProgress.completed}/{expeditionProgress.total}{' '}
                {tGlobal('expedition.journalEntriesComplete')}
              </p>
            </div>
            <ExpeditionPeak
              progress={expeditionProgress}
              className="size-24"
              tone="inverse"
            />
          </div>
          <img
            src={module.journalImage}
            alt=""
            className="h-72 w-full rounded-xl object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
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
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(22rem,0.8fr)]">
        <ModuleLauncherSections module={module} isReady={isReady} />
        <ObjectiveChecklist module={module} />
      </div>
    </section>
  )
}
