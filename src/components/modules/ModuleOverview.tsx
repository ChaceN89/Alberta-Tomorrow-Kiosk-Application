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
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'
import { ExpeditionPeak, ExpeditionStatusText } from './ExpeditionPeak'
import { ModuleLauncherSections } from './ModuleLauncherSections'

type ModuleOverviewProps = {
  module: LearningModule
}

export function ModuleOverview({ module }: ModuleOverviewProps) {
  const areObjectivesVisible = useObjectivesVisible()
  const { t } = useTranslation(module.translationNamespace)
  const { t: tHome } = useTranslation('home')
  const { t: tGlobal } = useTranslation('global')
  const { t: tJournal } = useTranslation('journal')
  const { state, preloadModule, isModuleReady } = useModulePreload()
  const { getExpeditionProgress, getReachedCheckpoints, startExpedition } =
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
        <button
          type="button"
          className="group relative w-full overflow-hidden rounded-2xl border-2 border-line bg-linear-to-b from-surface via-muted/25 to-muted/55 p-5 text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          aria-label={tJournal('viewJournalFor', { title: t(module.titleKey) })}
          onClick={() => {
            startExpedition(module.id)
            openJournal(module.id)
          }}
        >
          <span className="relative block h-72 w-full overflow-hidden rounded-xl bg-canvas transition-transform duration-300 ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.03] motion-reduce:transition-none">
            <img
              src={module.journalImage}
              alt=""
              className="absolute inset-0 size-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-linear-to-t from-ink/90 via-ink/45 to-transparent px-3 pt-24 pb-6">
              <span className="ps-2 text-surface">
                <span className="block text-xs font-bold tracking-wide uppercase">
                  {tGlobal('expedition.overviewProgress')}
                </span>
                <span className="block text-sm font-semibold">
                  {expeditionProgress.completed}/{expeditionProgress.total}{' '}
                  {tGlobal('expedition.journalEntriesComplete')}
                </span>
              </span>
              <ExpeditionPeak
                progress={expeditionProgress}
                className="size-24"
                tone="inverse"
              />
            </span>
          </span>
        </button>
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
      <div
        className={`grid items-start gap-6 ${
          areObjectivesVisible
            ? 'xl:grid-cols-[minmax(0,1fr)_minmax(22rem,0.8fr)]'
            : ''
        }`}
      >
        <ModuleLauncherSections module={module} isReady={isReady} />
        {areObjectivesVisible && <ObjectiveChecklist module={module} />}
      </div>
    </section>
  )
}
