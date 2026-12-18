/**
  File: ExploreMapNavBar.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Provide map navigation, module links, and journal access outside the map.

  Usage:
  - Rendered by the default and module-specific explore map views.

  Notes:
  - Unstarted expeditions select a concealed entry target instead of opening a map.
 */

// React
import { useEffect, useId, useRef, useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { CurrentExpeditionDropdown } from '@/components/layout/CurrentExpeditionDropdown'
import { ModuleSectionIcon } from '@/components/modules/ModuleSectionIcon'
import { TentIcon } from '@/components/icons/TentIcon'
import { JournalIcon } from '@/components/icons/JournalIcon'
import { MapIcon } from '@/components/icons/MapIcon'
import { MapResetIcon } from '@/components/icons/MapResetIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { useJournal } from '@/journal/context/useJournal'
import { ALBERTA_JOURNAL_PAGE_ID } from '@/journal/journal-ui/journalPages'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { modules, visibleModules } from '@/modules/registry'
import { getMissingCheckpoints } from '@/modules/destinationRequirements'
import { getModuleSections } from '@/modules/moduleSections'
import { getModuleExplorePath } from '@/modules/routes'
import { MapLayersPanel } from '../layers/MapLayersPanel'
import { StudyAreaPicker } from '../study-areas/StudyAreaPicker'
import { MapModeButtons } from './MapModeButtons'
import { RailPanel } from './RailPanel'
import { useDismissiblePanel } from './useDismissiblePanel'
import { MapGlobalSettings } from './MapGlobalSettings'
import { MapErrorPanel } from './MapErrorPanel'
import { useMapControls } from './MapControlsContext'
import { FlyoverControlPanel } from '../flyover/components/FlyoverControlPanel'

type ExploreMapNavigationProps = {
  moduleId?: string
}

export function ExploreMapNavBar({ moduleId }: ExploreMapNavigationProps) {
  const { t, i18n } = useTranslation('mapping')
  const { t: tJournal } = useTranslation('journal')
  const { t: tGlobal } = useTranslation('global')
  const { openJournal } = useJournal()
  const {
    isMapReady,
    isStyleLoading,
    isTerrainTransitioning,
    isResettingMap,
    isFlyoverEnabled,
    onResetMapView,
  } = useMapControls()
  const { getExpeditionProgress, isCheckpointReached } = useExpeditionProgress()
  const [isOpen, setIsOpen] = useState(false)
  const navigationId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const navigationRef = useRef<HTMLElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    navigationRef.current?.querySelector<HTMLElement>('a')?.focus()
  }, [isOpen])

  useDismissiblePanel(isOpen, setIsOpen, rootRef, triggerRef)

  const navigationLinkClassName =
    'flex min-h-12 items-center gap-3 rounded-xl px-4 font-semibold text-ink hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine'
  const currentNavigationItemClassName =
    'flex min-h-12 cursor-default items-center gap-3 rounded-xl bg-canvas px-4 font-semibold text-pine'
  const currentModule = modules.find((module) => module.id === moduleId)
  const currentModuleName = currentModule
    ? i18n.t(currentModule.titleKey, {
        ns: currentModule.translationNamespace,
      })
    : undefined
  // Unstarted expeditions stay concealed until found on the map; started ones list only once their map is open to the learner.
  const mapModules = visibleModules.filter(
    (module) =>
      module.id !== moduleId &&
      module.map &&
      (getExpeditionProgress(module).status === 'notStarted' ||
        getMissingCheckpoints(module, { type: 'explore' }, (checkpointId) =>
          isCheckpointReached(module.id, checkpointId),
        ).length === 0),
  )

  return (
    <>
      <div className="absolute top-4 left-4 z-(--z-content-popover) flex flex-col items-start gap-2">
        <div className="flex max-w-[calc(100vw-2rem)] flex-wrap items-center gap-2">
          <div ref={rootRef} className="relative">
            <Tooltip
              text={isOpen ? t('navigation.close') : t('navigation.open')}
            >
              <button
                ref={triggerRef}
                type="button"
                className="flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas"
                aria-label={
                  isOpen ? t('navigation.close') : t('navigation.open')
                }
                aria-expanded={isOpen}
                aria-controls={navigationId}
                onClick={() => setIsOpen((open) => !open)}
              >
                {isOpen ? (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-6"
                  >
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                ) : (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="size-6"
                  >
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </Tooltip>
            {isOpen && (
              <RailPanel
                as="nav"
                panelRef={navigationRef}
                id={navigationId}
                titleId={`${navigationId}-title`}
                title={t('title')}
              >
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="/base-camp"
                      className={navigationLinkClassName}
                      onClick={() => setIsOpen(false)}
                    >
                      <TentIcon className="size-5 shrink-0 text-pine" />
                      <span>{t('navigation.home')}</span>
                    </Link>
                  </li>
                  <li>
                    {moduleId ? (
                      <Link
                        to="/explore"
                        className={navigationLinkClassName}
                        onClick={() => setIsOpen(false)}
                      >
                        <MapIcon className="size-5 shrink-0 text-pine" />
                        <span>{t('navigation.defaultMap')}</span>
                      </Link>
                    ) : (
                      <span
                        aria-current="page"
                        className={currentNavigationItemClassName}
                      >
                        <MapIcon className="size-5 shrink-0" />
                        <span>{t('navigation.defaultMap')}</span>
                      </span>
                    )}
                  </li>
                </ul>

                {moduleId && currentModule && currentModuleName && (
                  <section
                    aria-labelledby={`${navigationId}-current-expedition`}
                    className="border-t border-line pt-4"
                  >
                    <h3
                      id={`${navigationId}-current-expedition`}
                      className="px-4 text-lg font-bold text-pine"
                    >
                      {t('navigation.activeExpedition')}
                    </h3>
                    <p className="mb-2 px-4 font-semibold wrap-anywhere text-ink">
                      {currentModuleName}
                    </p>
                    <ul className="space-y-2">
                      {getModuleSections(currentModule)
                        .filter((section) => section.id !== 'explore')
                        .map((section) => (
                          <li key={section.id}>
                            <Link
                              to={section.path}
                              className={navigationLinkClassName}
                              onClick={() => setIsOpen(false)}
                            >
                              <ModuleSectionIcon
                                section={section.id}
                                className="size-5 shrink-0 text-pine"
                              />
                              <span>{tGlobal(`sections.${section.id}`)}</span>
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </section>
                )}

                {mapModules.length > 0 && (
                  <section
                    aria-labelledby={`${navigationId}-expeditions`}
                    className="border-t border-line pt-4"
                  >
                    <h3
                      id={`${navigationId}-expeditions`}
                      className="mb-2 px-4 text-lg font-bold text-pine"
                    >
                      {t(
                        moduleId
                          ? 'navigation.otherExpeditions'
                          : 'navigation.expeditions',
                      )}
                    </h3>
                    <ul className="space-y-2">
                      {mapModules.map((module) => {
                        const ModuleIcon = module.icon
                        const moduleName = i18n.t(module.titleKey, {
                          ns: module.translationNamespace,
                        })
                        const isUndiscovered =
                          getExpeditionProgress(module).status === 'notStarted'

                        return (
                          <li key={module.id}>
                            {isUndiscovered ? (
                              <span className="flex min-h-12 cursor-default items-center gap-3 rounded-xl px-4 font-semibold text-ink select-none">
                                <ModuleIcon className="size-6 shrink-0 text-pine" />
                                <span
                                  className="mapping-poi-title--concealed"
                                  aria-hidden="true"
                                >
                                  {t('moduleEntry.title', {
                                    name: moduleName,
                                  })}
                                </span>
                                <span className="sr-only">
                                  {t('navigation.selectUndiscovered')}
                                </span>
                              </span>
                            ) : (
                              <Link
                                to={getModuleExplorePath(module.id)}
                                className={navigationLinkClassName}
                                onClick={() => setIsOpen(false)}
                              >
                                <ModuleIcon className="size-6 shrink-0 text-pine" />
                                <span>
                                  {t('navigation.expeditionMap', {
                                    moduleName,
                                  })}
                                </span>
                              </Link>
                            )}
                          </li>
                        )
                      })}
                    </ul>
                  </section>
                )}
              </RailPanel>
            )}
          </div>
          <Tooltip text={tJournal('openLabel')}>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full border border-line bg-surface text-pine shadow-lg hover:bg-canvas"
              aria-label={tJournal('openLabel')}
              onClick={() => openJournal(moduleId ?? ALBERTA_JOURNAL_PAGE_ID)}
            >
              <JournalIcon className="size-6" />
            </button>
          </Tooltip>
          <MapModeButtons />
          {isFlyoverEnabled && <FlyoverControlPanel />}
          {moduleId && <CurrentExpeditionDropdown variant="map" />}
        </div>
        <MapGlobalSettings />
        <MapErrorPanel />
        <Tooltip text={t('navigation.resetView')} placement="right">
          <button
            type="button"
            className="flex size-12 items-center justify-center rounded-full border border-ink bg-ink text-surface shadow-lg hover:bg-pine-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={t('navigation.resetView')}
            disabled={
              !isMapReady ||
              isStyleLoading ||
              isTerrainTransitioning ||
              isResettingMap
            }
            onClick={onResetMapView}
          >
            <MapResetIcon className="size-6" />
          </button>
        </Tooltip>
        <MapLayersPanel />
        <StudyAreaPicker />
      </div>
    </>
  )
}
