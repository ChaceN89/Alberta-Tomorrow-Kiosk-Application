/**
  File: DisplayTesting.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Provide a draggable development menu and set the document title and language.

  Usage:
  - Shared and app-state UI is imported by app or feature flows.

  Notes:
  - None.
 */

// React
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'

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
import { useExpeditionSession } from '@/save-data/expedition-session'
import { useQuizResultsDevTools } from '@/save-data/quiz-results'
import { useModulePreload } from '@/modules/useModulePreload'
import { useTutorial } from '@/tutorials/useTutorial'
import { markBaseCampTutorialCompleted } from '@/save-data/tutorial-progress/baseCampTutorialStorage'
import { ApplicationPreviewsPanel } from '../panels/ApplicationPreviewsPanel'
import {
  ApplicationPreview,
  type ApplicationPreviewKind,
} from '../panels/ApplicationPreview'
import { ProfileDataPanel } from '../panels/ProfileDataPanel'
import { TutorialsPanel } from '../panels/TutorialsPanel'
import { ModuleStatusPanel } from '../panels/ModuleStatusPanel'
import { ResetConfirmPanel } from '../panels/ResetConfirmPanel'
import { SiteFlagsPanel } from '../panels/SiteFlagsPanel'
import { SiteDefinitionsPanel } from '../panels/SiteDefinitionsPanel'
import { DeveloperIdentity } from './DeveloperIdentity'
import { DarkModeTestingToggle } from './DarkModeTestingToggle'
import { TailwindBreakPoints } from './TailwindBreakPoints'
import {
  PerformanceCounter,
  type PerformancePosition,
} from './PerformanceCounter'
import { getCurrentBreakpoint, getTailwindBreakpoints } from './breakpoints'
import { resetSite } from './resetSite'
import { useAlbertaDiscoveriesDevTools } from '@/save-data/alberta-discoveries/development/useAlbertaDiscoveriesDevTools'

// Styles
import '../development-tools.css'

type ActivePanel =
  | 'modules'
  | 'previews'
  | 'tutorials'
  | 'site'
  | 'definitions'
  | 'profileData'
  | null
type PendingReset = 'journal' | 'baseMap' | 'site' | null
type BreakpointMode = 'off' | 'guides' | 'guidesAndIndicator' | 'indicator'
type PerformanceMode = 'off' | PerformancePosition
const DEV_MENU_GROUP_IDS = [
  'account',
  'progress',
  'previews',
  'display',
] as const
type DevMenuGroupId = (typeof DEV_MENU_GROUP_IDS)[number]

const DEV_MENU_GROUP_STORAGE_PREFIX = 'alberta-expeditions:dev-menu-group:'
const DEV_TOOLS_SIZE = 48
const DEV_TOOLS_MARGIN = 16

function readOpenMenuGroups(): Record<DevMenuGroupId, boolean> {
  const groups: Record<DevMenuGroupId, boolean> = {
    account: false,
    progress: false,
    previews: false,
    display: false,
  }

  try {
    for (const id of DEV_MENU_GROUP_IDS) {
      const value = window.sessionStorage.getItem(
        `${DEV_MENU_GROUP_STORAGE_PREFIX}${id}`,
      )
      if (value !== null && value !== 'true' && value !== 'false') {
        console.warn(`Invalid developer menu preference for ${id}:`, value)
      } else {
        groups[id] = value === 'true'
      }
    }
  } catch (error) {
    console.error('Failed to read developer menu preferences.', error)
  }

  return groups
}

function DevMenuGroup({
  id,
  label,
  open,
  onToggle,
  children,
}: {
  id: DevMenuGroupId
  label: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  const contentId = `dev-menu-group-${id}`

  return (
    <section>
      <button
        type="button"
        className="dev-tool-menu-button font-semibold"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={onToggle}
      >
        <span aria-hidden="true" className="text-xl leading-none">
          {open ? '▾' : '▸'}
        </span>
        <span className="underline underline-offset-2">{label}</span>
      </button>
      <div id={contentId} hidden={!open} className="pl-4">
        {children}
      </div>
    </section>
  )
}

const NEXT_PERFORMANCE_MODE: Record<PerformanceMode, PerformanceMode> = {
  off: 'bottomRight',
  bottomRight: 'bottomCenter',
  bottomCenter: 'bottomLeft',
  bottomLeft: 'middleLeft',
  middleLeft: 'topLeft',
  topLeft: 'topCenter',
  topCenter: 'topRight',
  topRight: 'middleRight',
  middleRight: 'off',
}

const PERFORMANCE_LABELS: Record<PerformanceMode, string> = {
  off: 'off',
  bottomRight: 'bottom right',
  bottomCenter: 'bottom middle',
  bottomLeft: 'bottom left',
  middleLeft: 'left middle',
  topLeft: 'top left',
  topCenter: 'top middle',
  topRight: 'top right',
  middleRight: 'right middle',
}

const BREAKPOINT_LABELS: Record<BreakpointMode, string> = {
  off: 'Breakpoints: off',
  guides: 'Breakpoints: guides',
  guidesAndIndicator: 'Breakpoints: guides + current',
  indicator: 'Breakpoint: current',
}

const NEXT_BREAKPOINT_MODE: Record<BreakpointMode, BreakpointMode> = {
  off: 'guides',
  guides: 'guidesAndIndicator',
  guidesAndIndicator: 'indicator',
  indicator: 'off',
}

export function DisplayTesting() {
  const isDevelopment = import.meta.env.VITE_ENVIRONMENT === 'development'

  const { resetDiscoveries, markAllBasePoisDiscovered } =
    useAlbertaDiscoveriesDevTools()
  const { t: tGlobal, i18n } = useTranslation('global')
  const { user, isLoading: isAuthLoading } = useAuth()
  const { state: preloadState } = useModulePreload()
  const { finish: finishBaseCampTutorial } = useTutorial()
  const { resetExpeditionProgress } = useExpeditionProgressDevTools()
  const { clearSession } = useExpeditionSession()
  const { clearQuizResults } = useQuizResultsDevTools()
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroups, setOpenGroups] = useState<Record<DevMenuGroupId, boolean>>(
    () =>
      isDevelopment
        ? readOpenMenuGroups()
        : { account: false, progress: false, previews: false, display: false },
  )
  const [activePanel, setActivePanel] = useState<ActivePanel>(null)
  const [pendingReset, setPendingReset] = useState<PendingReset>(null)
  const [breakpointMode, setBreakpointMode] = useState<BreakpointMode>('off')
  const [performanceMode, setPerformanceMode] = useState<PerformanceMode>('off')
  const [toolPosition, setToolPosition] = useState(() => ({
    x: window.innerWidth - DEV_TOOLS_SIZE - DEV_TOOLS_MARGIN,
    y: DEV_TOOLS_MARGIN,
  }))
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
  } | null>(null)
  const draggedRef = useRef(false)
  const [previewKind, setPreviewKind] = useState<ApplicationPreviewKind | null>(
    null,
  )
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

  useEffect(() => {
    const keepToolsInViewport = () => {
      setToolPosition((position) => ({
        x: Math.max(
          DEV_TOOLS_MARGIN,
          Math.min(
            position.x,
            window.innerWidth - DEV_TOOLS_SIZE - DEV_TOOLS_MARGIN,
          ),
        ),
        y: Math.max(
          DEV_TOOLS_MARGIN,
          Math.min(
            position.y,
            window.innerHeight - DEV_TOOLS_SIZE - DEV_TOOLS_MARGIN,
          ),
        ),
      }))
    }

    window.addEventListener('resize', keepToolsInViewport)
    return () => window.removeEventListener('resize', keepToolsInViewport)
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

  const toggleMenuGroup = (id: DevMenuGroupId) => {
    const open = !openGroups[id]
    setOpenGroups((current) => ({ ...current, [id]: open }))
    try {
      window.sessionStorage.setItem(
        `${DEV_MENU_GROUP_STORAGE_PREFIX}${id}`,
        String(open),
      )
    } catch (error) {
      console.error('Failed to save developer menu preferences.', error)
      toast.error(
        'Developer menu preferences could not be saved for this tab.',
        { toasterId: NOTIFICATION_TOASTER_ID },
      )
    }
  }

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
      await clearQuizResults()
      await clearSession()
      toast('Journal progress reset.', {
        toasterId: NOTIFICATION_TOASTER_ID,
      })
    } else if (pendingReset === 'baseMap') {
      if (await resetDiscoveries()) {
        toast('Base map progress reset.', {
          toasterId: NOTIFICATION_TOASTER_ID,
        })
      } else {
        toast.error(
          "Progress can't be saved in this browser, so it will be lost when you leave this page.",
          {
            toasterId: NOTIFICATION_TOASTER_ID,
          },
        )
      }
    } else if (pendingReset === 'site') {
      if (
        !(await resetSite(
          resetExpeditionProgress,
          resetDiscoveries,
          clearQuizResults,
          clearSession,
        ))
      ) {
        toast.error(
          "Progress can't be saved in this browser, so it will be lost when you leave this page.",
          {
            toasterId: NOTIFICATION_TOASTER_ID,
          },
        )
      }
    }

    setPendingReset(null)
  }

  const handleMarkAllBasePoisDiscovered = async () => {
    if (await markAllBasePoisDiscovered()) {
      toast('All base POIs marked as discovered.', {
        toasterId: NOTIFICATION_TOASTER_ID,
      })
    } else {
      toast.error(
        "Progress can't be saved in this browser, so it will be lost when you leave this page.",
        {
          toasterId: NOTIFICATION_TOASTER_ID,
        },
      )
    }
  }

  const handleCompleteBaseCampTutorial = () => {
    finishBaseCampTutorial()
    markBaseCampTutorialCompleted()
    toast('Base Camp tutorial is now marked complete.', {
      toasterId: NOTIFICATION_TOASTER_ID,
    })
  }

  const performanceLabel = `Performance: ${PERFORMANCE_LABELS[performanceMode]}`
  const openMenuAbove = toolPosition.y > window.innerHeight / 2
  const alignMenuRight =
    toolPosition.x + DEV_TOOLS_SIZE + 288 > window.innerWidth
  const handleToolPointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (event.button !== 0) return
    draggedRef.current = false
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: toolPosition.x,
      originY: toolPosition.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const handleToolPointerMove = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const deltaX = event.clientX - drag.startX
    const deltaY = event.clientY - drag.startY
    if (Math.abs(deltaX) + Math.abs(deltaY) > 4) draggedRef.current = true
    setToolPosition({
      x: Math.max(
        DEV_TOOLS_MARGIN,
        Math.min(
          drag.originX + deltaX,
          window.innerWidth - DEV_TOOLS_SIZE - DEV_TOOLS_MARGIN,
        ),
      ),
      y: Math.max(
        DEV_TOOLS_MARGIN,
        Math.min(
          drag.originY + deltaY,
          window.innerHeight - DEV_TOOLS_SIZE - DEV_TOOLS_MARGIN,
        ),
      ),
    })
  }
  const finishToolDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
  }

  const tools = (
    <>
      {performanceMode !== 'off' && (
        <PerformanceCounter
          position={performanceMode}
          onClose={() => setPerformanceMode('off')}
        />
      )}
      <div
        className={`pointer-events-auto fixed z-(--z-dev-tools) flex flex-col gap-2 ${
          alignMenuRight ? 'items-end' : 'items-start'
        }`}
        style={{ left: toolPosition.x, top: toolPosition.y }}
      >
        <button
          type="button"
          aria-label={
            menuOpen || activePanel || pendingReset
              ? 'Close developer tools'
              : 'Open developer tools'
          }
          aria-expanded={
            menuOpen || activePanel !== null || pendingReset !== null
          }
          aria-haspopup="true"
          className="dev-tools-surface flex size-12 cursor-pointer touch-none items-center justify-center rounded-full border border-line text-xl shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus active:cursor-grabbing motion-reduce:transition-none"
          onPointerDown={handleToolPointerDown}
          onPointerMove={handleToolPointerMove}
          onPointerUp={finishToolDrag}
          onPointerCancel={finishToolDrag}
          onClick={() => {
            if (draggedRef.current) {
              draggedRef.current = false
              return
            }
            toggleTools()
          }}
        >
          <span aria-hidden="true">
            {menuOpen || activePanel || pendingReset ? '×' : '⚙'}
          </span>
        </button>
        {menuOpen && (
          <nav
            aria-label="Developer Tools"
            className={`dev-tools-surface w-72 max-w-[calc(100vw-2rem)] animate-[development-menu-enter_180ms_ease-out_both] space-y-2 overflow-y-auto rounded-2xl border border-line p-3 shadow-xl motion-reduce:animate-none ${
              openMenuAbove
                ? 'absolute bottom-[calc(100%+0.5rem)] origin-bottom-right'
                : 'absolute top-[calc(100%+0.5rem)] origin-top-right'
            } ${alignMenuRight ? 'right-0' : 'left-0'}`}
            style={{
              maxHeight: openMenuAbove
                ? `calc(${Math.max(toolPosition.y, 160)}px - 2rem)`
                : `calc(100dvh - ${Math.max(
                    toolPosition.y + DEV_TOOLS_SIZE,
                    80,
                  )}px - 2rem)`,
            }}
          >
            <p className="px-2 pb-1 text-sm font-semibold text-muted">
              Developer Tools
            </p>
            <DeveloperIdentity />
            <DevMenuGroup
              id="account"
              label="Profile & data"
              open={openGroups.account}
              onToggle={() => toggleMenuGroup('account')}
            >
              <button
                type="button"
                className="dev-tool-menu-button"
                onClick={() => openPanel('profileData')}
              >
                <span aria-hidden="true">▤</span>
                Profile &amp; data status
              </button>
              <button
                type="button"
                className="dev-tool-menu-button disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isAuthLoading || !user}
                title={
                  user
                    ? "Backend saving isn't connected yet. No data was saved."
                    : 'Sign in to enable backend saving.'
                }
                onClick={() =>
                  toast(
                    "Backend saving isn't connected yet. No data was saved.",
                    {
                      toasterId: NOTIFICATION_TOASTER_ID,
                    },
                  )
                }
              >
                <span aria-hidden="true">⬆</span>
                Save to backend
              </button>
            </DevMenuGroup>
            <DevMenuGroup
              id="progress"
              label="Site & progress"
              open={openGroups.progress}
              onToggle={() => toggleMenuGroup('progress')}
            >
              <button
                type="button"
                className="dev-tool-menu-button"
                onClick={() => openPanel('site')}
              >
                <span aria-hidden="true">⚑</span>
                Site flags
              </button>
              <button
                type="button"
                className="dev-tool-menu-button"
                onClick={() => openPanel('modules')}
              >
                <span aria-hidden="true">◉</span>
                Modules
              </button>
              <button
                type="button"
                className="dev-tool-menu-button"
                onClick={() => openPanel('tutorials')}
              >
                <span aria-hidden="true">?</span>
                Tutorials
              </button>
            </DevMenuGroup>
            <DevMenuGroup
              id="previews"
              label="Previews & examples"
              open={openGroups.previews}
              onToggle={() => toggleMenuGroup('previews')}
            >
              <button
                type="button"
                className="dev-tool-menu-button"
                onClick={() => openPanel('previews')}
              >
                <span aria-hidden="true">▶</span>
                Application previews
              </button>
              <Link
                to="/development"
                className="dev-tool-menu-button"
                onClick={closeAllTools}
              >
                <span aria-hidden="true">◇</span>
                Development page
              </Link>
            </DevMenuGroup>
            <DevMenuGroup
              id="display"
              label="Display & language"
              open={openGroups.display}
              onToggle={() => toggleMenuGroup('display')}
            >
              <button
                type="button"
                aria-pressed={breakpointMode !== 'off'}
                aria-label={BREAKPOINT_LABELS[breakpointMode]}
                className="dev-tool-menu-button"
                onClick={() =>
                  setBreakpointMode((mode) => NEXT_BREAKPOINT_MODE[mode])
                }
              >
                <span aria-hidden="true">⌗</span>
                {BREAKPOINT_LABELS[breakpointMode]}
              </button>
              <button
                type="button"
                aria-pressed={performanceMode !== 'off'}
                aria-label={performanceLabel}
                className="dev-tool-menu-button"
                onClick={() =>
                  setPerformanceMode((mode) => NEXT_PERFORMANCE_MODE[mode])
                }
              >
                <span aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-5"
                  >
                    <path d="M3 13h4l3-8 4 14 3-8h4" />
                  </svg>
                </span>
                {performanceLabel}
              </button>
              <DarkModeTestingToggle />
              <button
                type="button"
                className="dev-tool-menu-button"
                onClick={() => openPanel('definitions')}
              >
                <span aria-hidden="true">≡</span>
                Site definitions
              </button>
              <button
                type="button"
                className="dev-tool-menu-button"
                aria-label={`Switch language to ${currentLanguage === 'en' ? 'French' : 'English'}`}
                onClick={() =>
                  void i18n.changeLanguage(
                    currentLanguage === 'en' ? 'fr' : 'en',
                  )
                }
              >
                <span aria-hidden="true">文</span>
                {currentLanguage === 'en'
                  ? 'English → French'
                  : 'French → English'}
              </button>
            </DevMenuGroup>
          </nav>
        )}
      </div>
      {(breakpointMode === 'indicator' ||
        breakpointMode === 'guidesAndIndicator') && (
        <div className="fixed top-4 right-20 z-(--z-dev-tools)">
          <span
            className="dev-tools-surface flex size-12 items-center justify-center rounded-full border border-line font-mono text-sm font-bold shadow-lg"
            aria-label={`Current breakpoint: ${currentBreakpoint}`}
            title={`Current breakpoint: ${currentBreakpoint}`}
          >
            {currentBreakpoint}
          </span>
        </div>
      )}
      <TailwindBreakPoints
        visible={
          breakpointMode === 'guides' || breakpointMode === 'guidesAndIndicator'
        }
        currentBreakpoint={currentBreakpoint}
        breakpoints={breakpoints}
      />
      {(activePanel || pendingReset) && (
        <div
          className={`pointer-events-auto fixed top-20 right-4 z-(--z-dev-tools) animate-[development-menu-enter_180ms_ease-out_both] motion-reduce:animate-none ${
            activePanel === 'definitions'
              ? 'w-[min(42rem,calc(100vw-2rem))]'
              : 'w-[min(28rem,calc(100vw-2rem))]'
          }`}
        >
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
            <ApplicationPreviewsPanel
              onClose={closePanel}
              onPreview={setPreviewKind}
            />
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
              onMarkAllBasePoisDiscovered={handleMarkAllBasePoisDiscovered}
            />
          )}
          {activePanel === 'definitions' && (
            <SiteDefinitionsPanel onClose={closePanel} />
          )}
          {pendingReset && (
            <ResetConfirmPanel
              title={
                pendingReset === 'journal'
                  ? 'Reset local expedition progress?'
                  : pendingReset === 'baseMap'
                    ? 'Reset base POI discoveries?'
                    : 'Reset local site data?'
              }
              description={
                pendingReset === 'journal'
                  ? "This clears started expeditions, field notes, and optional journal discoveries saved in this browser only. Alberta Map discoveries are kept. It does not change your shared account profile or remote data. It can't be undone."
                  : pendingReset === 'baseMap'
                    ? "This clears base POI discoveries and first-visit dates saved in this browser only. Expedition checkpoints and Base Camp tutorial completion are kept. It can't be undone."
                    : "This clears the journal, map discoveries, and Base Camp tutorial completion saved in this browser, then reloads the site as if you were a first-time visitor. It does not affect your account profile or remote data. It can't be undone."
              }
              onConfirm={confirmReset}
              onCancel={cancelReset}
            />
          )}
        </div>
      )}
      {previewKind && (
        <ApplicationPreview
          kind={previewKind}
          onClose={() => setPreviewKind(null)}
        />
      )}
    </>
  )

  return tools
}
