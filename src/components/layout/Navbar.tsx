/**
  File: Navbar.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the app brand, navigation actions, expedition menu, and module preload progress.
  - Keep journal access available throughout the app and tutorial access on the home page.

  Usage:
  - Rendered by Layout above the routed page content.

  Notes:
  - Language is chosen in the profile preferences, not here.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link, useLocation } from 'react-router-dom'

// Assets
import logo from '@/assets/expedition.svg'

// Application code
import { useTutorial } from '@/tutorials/useTutorial'
import { useJournal } from '@/journal/context/useJournal'
import { useModulePreload } from '@/modules/useModulePreload'
import { HelpIcon } from '@/components/icons/HelpIcon'
import { JournalIcon } from '@/components/icons/JournalIcon'
import { MapIcon } from '@/components/icons/MapIcon'
import { PlaneIcon } from '@/components/icons/PlaneIcon'
import { TentIcon } from '@/components/icons/TentIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { useAccountProfile } from '@/auth/useAccountProfile'
import { useAutoHideNavbar } from './useAutoHideNavbar'
import { ExpeditionNavMenu } from './ExpeditionNavMenu'

export function Navbar() {
  const { t } = useTranslation('global')
  const { t: tJournal } = useTranslation('journal')
  const { pathname } = useLocation()
  const { state: preloadState } = useModulePreload()
  const { openJournal } = useJournal()
  const { restartTutorial } = useTutorial()
  const { avatarUrl, handleAvatarImageError } = useAccountProfile()
  const isExperienceEntryRoute = ['/', '/login', '/register'].includes(pathname)
  const { isHidden, reveal } = useAutoHideNavbar()

  return (
    <header
      onFocusCapture={reveal}
      className={`sticky top-0 z-(--z-site-navbar) border-b border-line bg-surface transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="mx-auto flex max-w-app flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          to="/"
          className="flex min-h-12 items-center gap-3 text-xl font-bold text-pine"
        >
          <img src={logo} alt="" className="size-9" />
          {t('app.name')}
        </Link>
        <div className="flex flex-wrap items-center gap-6">
          <nav
            aria-label={t('navigation.label')}
            className="flex items-center gap-4"
          >
            <ExpeditionNavMenu />
            <Tooltip text={t('navigation.baseCamp')}>
              <Link
                to="/base-camp"
                className="button-secondary size-12 shrink-0 p-0"
                aria-label={t('navigation.baseCamp')}
                aria-current={pathname === '/base-camp' ? 'page' : undefined}
              >
                <TentIcon className="size-6" />
              </Link>
            </Tooltip>
            {!isExperienceEntryRoute && (
              <>
                <Tooltip text={t('navigation.exploreMap')}>
                  <Link
                    to="/explore"
                    className="button-secondary size-12 shrink-0 p-0"
                    aria-label={t('navigation.exploreMap')}
                    aria-current={pathname === '/explore' ? 'page' : undefined}
                  >
                    <MapIcon className="size-6" />
                  </Link>
                </Tooltip>
                <Tooltip text={t('navigation.flyoverMap')}>
                  <Link
                    to="/explore?flyover=true"
                    className="button-secondary size-12 shrink-0 p-0"
                    aria-label={t('navigation.flyoverMap')}
                  >
                    <PlaneIcon className="size-6" />
                  </Link>
                </Tooltip>
                <Tooltip text={tJournal('openLabel')}>
                  <button
                    type="button"
                    data-tutorial="journal-button"
                    className="button-secondary size-12 shrink-0 p-0"
                    aria-label={tJournal('openLabel')}
                    onClick={() =>
                      openJournal(
                        pathname.match(/^\/expeditions\/([^/]+)/)?.[1],
                      )
                    }
                  >
                    <JournalIcon className="size-6" />
                  </button>
                </Tooltip>
                {pathname === '/base-camp' && (
                  <button
                    type="button"
                    data-tutorial="help-button"
                    className="group inline-flex size-12 shrink-0 items-center justify-center rounded-full p-0 text-pine hover:text-pine-dark"
                    aria-label={t('navigation.startTutorial')}
                    onClick={() => restartTutorial()}
                  >
                    <HelpIcon className="size-6 transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none" />
                  </button>
                )}
              </>
            )}
            <Link
              to="/profile"
              className="button-secondary size-12 shrink-0 overflow-hidden rounded-full p-0"
              aria-label={t('navigation.profile')}
              aria-current={pathname === '/profile' ? 'page' : undefined}
            >
              <img
                src={avatarUrl}
                alt=""
                className="size-full object-cover"
                onError={handleAvatarImageError}
                referrerPolicy="no-referrer"
              />
            </Link>
          </nav>
        </div>
      </div>
      <div className="h-1 w-full">
        {preloadState.status === 'loading' && (
          <div
            role="progressbar"
            aria-label={t('preload.progressLabel')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={preloadState.progress}
            aria-valuetext={t('preload.progressValue', {
              percent: preloadState.progress,
            })}
            className="h-full w-full bg-line"
          >
            <div
              className="h-full bg-pine transition-[width] duration-150"
              style={{ width: `${preloadState.progress}%` }}
            />
          </div>
        )}
      </div>
    </header>
  )
}
