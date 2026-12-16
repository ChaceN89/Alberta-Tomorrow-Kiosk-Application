/**
  File: DisplayTesting.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Provide the development menu and set the document title and language.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// React
import { useEffect, useState } from 'react'

// Notifications
import { toast } from 'react-hot-toast'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useAuth } from '@/auth/useAuth'
import { NOTIFICATION_TOASTER_ID } from '@/components/toasts/toasterIds'
import { useExpeditionProgressDevTools } from '@/save-data/expedition-progress/development/useExpeditionProgressDevTools'
import { useModulePreload } from '@/modules/useModulePreload'
import { useTutorial } from '@/tutorials/useTutorial'
import { markBaseCampTutorialCompleted } from '@/save-data/tutorial-progress/baseCampTutorialStorage'
import { ApplicationPreviewsPanel } from '../panels/ApplicationPreviewsPanel'
import { ProfileDataPanel } from '../panels/ProfileDataPanel'
import { TutorialsPanel } from '../panels/TutorialsPanel'
import { ModuleStatusPanel } from '../panels/ModuleStatusPanel'
import { ResetConfirmPanel } from '../panels/ResetConfirmPanel'
import { SiteFlagsPanel } from '../panels/SiteFlagsPanel'
import { DeveloperIdentity } from './DeveloperIdentity'
import { DarkModeTestingToggle } from './DarkModeTestingToggle'
import { TailwindBreakPoints } from './TailwindBreakPoints'
import { getCurrentBreakpoint, getTailwindBreakpoints } from './breakpoints'
import { resetSite } from './resetSite'
import { useAlbertaDiscoveriesDevTools } from '@/save-data/alberta-discoveries/development/useAlbertaDiscoveriesDevTools'

type ActivePanel =
  'modules' | 'previews' | 'tutorials' | 'site' | 'profileData' | null
type PendingReset = 'journal' | 'baseMap' | 'site' | null
type BreakpointMode = 'off' | 'guides' | 'indicator'

export function DisplayTesting() {
  const isDevelopment = import.meta.env.VITE_ENVIRONMENT === 'development'
  const { t } = useTranslation('development')
  const { resetDiscoveries, markAllBasePoisDiscovered } =
    useAlbertaDiscoveriesDevTools()
  const { t: tGlobal, i18n } = useTranslation('global')
  const { user, isLoading: isAuthLoading } = useAuth()
  const { state: preloadState } = useModulePreload()
  const { finish: finishBaseCampTutorial } = useTutorial()
  const {
    completeAllModules,
    progressAllNextCheckpoints,
    resetExpeditionProgress,
    startAllExpeditions,
  } = useExpeditionProgressDevTools()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePanel, setActivePanel] = useState<ActivePanel>(null)
  const [pendingReset, setPendingReset] = useState<PendingReset>(null)
  const [breakpointMode, setBreakpointMode] = useState<BreakpointMode>('off')
  const [breakpoints] = useState(() =>
    isDevelopment ? getTailwindBreakpoints() : [],
  )
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth)
  const currentLanguage = i18n.resolvedLanguage ?? 'en'
  const currentBreakpoint = getCurrentBreakpoint(viewportWidth, breakpoints)

  // Runs in every build (this component always mounts); only the prefix is dev-only.
  useEffect(() => {
    document.documentElement.lang = currentLanguage
    document.title = `${isDevelopment ? 'Dev | ' : ''}${tGlobal('app.name')}`
  }, [currentLanguage, isDevelopment, tGlobal])

  useEffect(() => {
    const updateViewportWidth = () => setViewportWidth(window.innerWidth)

    window.addEventListener('resize', updateViewportWidth)
    return () => window.removeEventListener('resize', updateViewportWidth)
  }, [])

  // Escape closes the innermost open layer: confirmation or panel, then the menu.
  useEffect(() => {
    if (!menuOpen && !activePanel && !pendingReset) return

    const closeOnEscape = (event: KeyboardEvent) => {
      // Modal dialogs handle Escape outside the developer tools.
      const isInDeveloperTools =
        event.target instanceof Element &&
        Boolean(event.target.closest('[id$="-dev-tools-root"]'))

      if (
        event.key !== 'Escape' ||
        (document.querySelector('dialog[open]') && !isInDeveloperTools)
      ) {
        return
      }

      event.preventDefault()

      if (pendingReset || activePanel) {
        setPendingReset(null)
        setActivePanel(null)
        setMenuOpen(true)
      } else {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [activePanel, menuOpen, pendingReset])

  if (!isDevelopment) return null

  const toggleTools = () => {
    const toolsAreOpen =
      menuOpen || activePanel !== null || pendingReset !== null
    setMenuOpen(!toolsAreOpen)
    setActivePanel(null)
    setPendingReset(null)
  }

  const openPanel = (panel: Exclude<ActivePanel, null>) => {
    setActivePanel(panel)
    setMenuOpen(false)
  }

  const closePanel = () => {
    setActivePanel(null)
    setMenuOpen(true)
  }

  const closeAllTools = () => {
    setActivePanel(null)
    setMenuOpen(false)
  }

  const askToReset = (reset: Exclude<PendingReset, null>) => {
    setMenuOpen(false)
    setActivePanel(null)
    setPendingReset(reset)
  }

  const cancelReset = () => {
    setPendingReset(null)
    setMenuOpen(true)
  }

  const confirmReset = async () => {
    if (pendingReset === 'journal') {
      await resetExpeditionProgress()
      toast(t('journalReset'), {
        toasterId: NOTIFICATION_TOASTER_ID,
      })
    } else if (pendingReset === 'baseMap') {
      if (await resetDiscoveries()) {
        toast(t('baseMapReset'), { toasterId: NOTIFICATION_TOASTER_ID })
      } else {
        toast.error(t('storageUnavailable'), {
          toasterId: NOTIFICATION_TOASTER_ID,
        })
      }
    } else if (pendingReset === 'site') {
      if (!(await resetSite(resetExpeditionProgress, resetDiscoveries))) {
        toast.error(t('storageUnavailable'), {
          toasterId: NOTIFICATION_TOASTER_ID,
        })
      }
    }

    setPendingReset(null)
  }

  const handleCompleteAllModules = () => {
    completeAllModules()
    toast(t('allModulesComplete'), {
      toasterId: NOTIFICATION_TOASTER_ID,
    })
  }

  const handleMarkAllBasePoisDiscovered = async () => {
    if (await markAllBasePoisDiscovered()) {
      toast(t('allBasePoisDiscovered'), {
        toasterId: NOTIFICATION_TOASTER_ID,
      })
    } else {
      toast.error(t('storageUnavailable'), {
        toasterId: NOTIFICATION_TOASTER_ID,
      })
    }
  }

  const handleProgressAllNextCheckpoints = () => {
    const progressed = progressAllNextCheckpoints()
    toast(
      progressed > 0
        ? t('expeditionsAdvanced', { count: progressed })
        : t('allExpeditionsAlreadyComplete'),
      { toasterId: NOTIFICATION_TOASTER_ID },
    )
  }

  const handleCompleteBaseCampTutorial = () => {
    finishBaseCampTutorial()
    markBaseCampTutorialCompleted()
    toast(t('baseCampTutorialComplete'), {
      toasterId: NOTIFICATION_TOASTER_ID,
    })
  }

  const handleStartAllExpeditions = () => {
    startAllExpeditions()
    toast(t('allExpeditionsStarted'), {
      toasterId: NOTIFICATION_TOASTER_ID,
    })
  }

  const tools = (
    <>
      <div className="pointer-events-auto fixed top-4 right-4 z-(--z-dev-tools) flex flex-col items-end gap-2">
        <button
          type="button"
          aria-label={t(
            menuOpen || activePanel || pendingReset
              ? 'closeTools'
              : 'openTools',
          )}
          aria-expanded={
            menuOpen || activePanel !== null || pendingReset !== null
          }
          aria-haspopup="true"
          className="flex size-12 items-center justify-center rounded-full bg-gray-800/35 text-xl text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-gray-800/70 hover:scale-105 motion-reduce:transition-none"
          onClick={toggleTools}
        >
          <span aria-hidden="true">
            {menuOpen || activePanel || pendingReset ? '×' : '⚙'}
          </span>
        </button>
        {menuOpen && (
          <nav
            aria-label={t('tools')}
            className="max-h-[calc(100dvh-6rem)] w-72 origin-top-right animate-[development-menu-enter_180ms_ease-out_both] space-y-2 overflow-y-auto rounded-2xl border border-line bg-surface p-3 text-ink shadow-xl motion-reduce:animate-none"
          >
            <p className="px-2 pb-1 text-sm font-semibold text-muted">
              {t('tools')}
            </p>
            <DeveloperIdentity />
            <button
              type="button"
              className="dev-tool-menu-button"
              onClick={() => openPanel('profileData')}
            >
              <span aria-hidden="true">▤</span>
              {t('profileData.title')}
            </button>
            <button
              type="button"
              role="menuitem"
              className="dev-tool-menu-button disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isAuthLoading || !user}
              title={
                user
                  ? t('saveBackendUnavailable')
                  : t('saveBackendRequiresLogin')
              }
              onClick={() =>
                toast(t('saveBackendUnavailable'), {
                  toasterId: NOTIFICATION_TOASTER_ID,
                })
              }
            >
              <span aria-hidden="true">⬆</span>
              {t('saveBackend')}
            </button>
            <button
              type="button"
              className="dev-tool-menu-button"
              onClick={() => openPanel('site')}
            >
              <span aria-hidden="true">⚑</span>
              {t('siteFlags')}
            </button>
            <button
              type="button"
              role="menuitem"
              className="dev-tool-menu-button"
              onClick={() => openPanel('modules')}
            >
              <span aria-hidden="true">◉</span>
              {t('modules')}
            </button>
            <button
              type="button"
              className="dev-tool-menu-button"
              onClick={() => openPanel('tutorials')}
            >
              <span aria-hidden="true">?</span>
              {t('tutorials')}
            </button>
            <button
              type="button"
              role="menuitem"
              className="dev-tool-menu-button"
              onClick={() => openPanel('previews')}
            >
              <span aria-hidden="true">▶</span>
              {t('applicationPreviews')}
            </button>
            <Link
              to="/development"
              className="dev-tool-menu-button"
              onClick={closeAllTools}
            >
              <span aria-hidden="true">◇</span>
              {t('developerPage')}
            </Link>
            <button
              type="button"
              aria-pressed={breakpointMode !== 'off'}
              aria-label={t(`breakpointMode.${breakpointMode}`)}
              className="dev-tool-menu-button"
              onClick={() =>
                setBreakpointMode((mode) =>
                  mode === 'off'
                    ? 'guides'
                    : mode === 'guides'
                      ? 'indicator'
                      : 'off',
                )
              }
            >
              <span aria-hidden="true">⌗</span>
              {t(`breakpointMode.${breakpointMode}`)}
            </button>
            <DarkModeTestingToggle />
            <button
              type="button"
              role="menuitem"
              className="dev-tool-menu-button"
              aria-label={t('switchLanguage', {
                language: tGlobal(
                  currentLanguage === 'en' ? 'language.fr' : 'language.en',
                ),
              })}
              onClick={() =>
                void i18n.changeLanguage(currentLanguage === 'en' ? 'fr' : 'en')
              }
            >
              <span aria-hidden="true">文</span>
              {currentLanguage === 'en'
                ? `${tGlobal('language.en')} → ${tGlobal('language.fr')}`
                : `${tGlobal('language.fr')} → ${tGlobal('language.en')}`}
            </button>
          </nav>
        )}
      </div>
      {breakpointMode === 'indicator' && (
        <div className="fixed top-4 right-20 z-(--z-dev-tools)">
          <span
            className="flex size-12 items-center justify-center rounded-full bg-gray-800 font-mono text-sm font-bold text-white shadow-lg"
            aria-label={t('currentBreakpoint', {
              breakpoint: currentBreakpoint,
            })}
            title={t('currentBreakpoint', {
              breakpoint: currentBreakpoint,
            })}
          >
            {currentBreakpoint}
          </span>
        </div>
      )}
      <TailwindBreakPoints
        visible={breakpointMode === 'guides'}
        currentBreakpoint={currentBreakpoint}
        breakpoints={breakpoints}
      />
      {(activePanel || pendingReset) && (
        <div className="pointer-events-auto fixed top-20 right-4 z-(--z-dev-tools) w-[min(28rem,calc(100vw-2rem))] animate-[development-menu-enter_180ms_ease-out_both] motion-reduce:animate-none">
          {activePanel === 'profileData' && (
            <ProfileDataPanel onClose={closePanel} />
          )}
          {activePanel === 'modules' && (
            <ModuleStatusPanel
              preloadState={preloadState}
              onClose={closePanel}
            />
          )}
          {activePanel === 'previews' && (
            <ApplicationPreviewsPanel onClose={closePanel} />
          )}
          {activePanel === 'tutorials' && (
            <TutorialsPanel
              onClose={closePanel}
              onTutorialStarted={closeAllTools}
              onCompleteBaseCampTutorial={handleCompleteBaseCampTutorial}
            />
          )}
          {activePanel === 'site' && (
            <SiteFlagsPanel
              onClose={closePanel}
              onResetSite={() => askToReset('site')}
              onResetJournal={() => askToReset('journal')}
              onResetBaseMap={() => askToReset('baseMap')}
              onStartAllExpeditions={handleStartAllExpeditions}
              onProgressAllNextCheckpoints={handleProgressAllNextCheckpoints}
              onCompleteAllModules={handleCompleteAllModules}
              onMarkAllBasePoisDiscovered={handleMarkAllBasePoisDiscovered}
            />
          )}
          {pendingReset && (
            <ResetConfirmPanel
              title={t(
                pendingReset === 'journal'
                  ? 'confirmResetJournalTitle'
                  : pendingReset === 'baseMap'
                    ? 'confirmResetBaseMapTitle'
                    : 'confirmResetSiteTitle',
              )}
              description={t(
                pendingReset === 'journal'
                  ? 'confirmResetJournalDescription'
                  : pendingReset === 'baseMap'
                    ? 'confirmResetBaseMapDescription'
                    : 'confirmResetSiteDescription',
              )}
              onConfirm={confirmReset}
              onCancel={cancelReset}
            />
          )}
        </div>
      )}
    </>
  )

  return tools
}
