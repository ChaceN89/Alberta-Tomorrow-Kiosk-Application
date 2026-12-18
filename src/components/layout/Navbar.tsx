/**
  File: Navbar.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render the app brand, navigation actions, expedition menu, and module preload progress.
  - Keep journal access available throughout the app and tutorial access on the home page.

  Usage:
  - Rendered by Layout above the routed page content.

  Notes:
  - Language is chosen in the profile preferences, not here.
 */
// React
import { useId, useState } from 'react'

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
import { useAuth } from '@/auth/useAuth'
import { CurrentExpeditionDropdown } from './CurrentExpeditionDropdown'
import { visibleModules } from '@/modules/registry'
import { getModuleOverviewPath } from '@/modules/routes'

const NAVBAR_ITEM_CLASS = 'button-secondary site-navbar__mobile-item'

export function Navbar() {
  const { t, i18n } = useTranslation('global')
  const { t: tJournal } = useTranslation('journal')
  const { t: tAccount } = useTranslation('account')
  const { pathname } = useLocation()
  const { state: preloadState } = useModulePreload()
  const { openJournal } = useJournal()
  const { restartTutorial } = useTutorial()
  const { profile, avatarUrl, handleAvatarImageError } = useAccountProfile()
  const { user, isLoading: isAuthLoading } = useAuth()
  const isExperienceEntryRoute = ['/', '/login', '/register'].includes(pathname)
  const routeModuleId = pathname.match(/^\/expeditions\/([^/]+)/)?.[1]
  const routeModule = visibleModules.find(
    (module) => module.id === routeModuleId,
  )
  const RouteModuleIcon = routeModule?.icon
  const brandTitle = routeModule
    ? i18n.t(routeModule.titleKey, {
        ns: routeModule.translationNamespace,
        defaultValue: routeModule.titleKey,
      })
    : t('app.name')
  const profileDisplayName = isAuthLoading
    ? tAccount('profile.loading')
    : [profile?.firstName, profile?.lastName]
        .filter((name): name is string => Boolean(name))
        .join(' ') ||
      user?.username ||
      tAccount('profile.guestName')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuId = useId()
  return (
    <header className="sticky top-0 z-(--z-site-navbar) border-b border-line bg-surface">
      <div className="mx-auto flex max-w-app flex-nowrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            to={
              routeModule ? getModuleOverviewPath(routeModule.id) : '/base-camp'
            }
            className="site-navbar__brand flex min-h-11 min-w-0 items-center gap-2 text-lg font-bold text-pine sm:gap-3 sm:text-xl"
          >
            {RouteModuleIcon ? (
              <RouteModuleIcon className="size-8 shrink-0 sm:size-9" />
            ) : (
              <img src={logo} alt="" className="size-8 shrink-0 sm:size-9" />
            )}
            <span className="truncate">{brandTitle}</span>
          </Link>
          {pathname === '/base-camp' && (
            <Tooltip text={t('navigation.startTutorial')}>
              <button
                type="button"
                data-tutorial="help-button"
                className="group inline-flex size-9 shrink-0 items-center justify-center rounded-full p-0 text-pine hover:text-pine-dark"
                aria-label={t('navigation.startTutorial')}
                onClick={() => restartTutorial()}
              >
                <HelpIcon className="size-5 transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none" />
              </button>
            </Tooltip>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="button-secondary size-11 p-0 md:hidden"
            aria-expanded={isMenuOpen}
            aria-controls={menuId}
            aria-label={t(
              isMenuOpen ? 'navigation.closeMenu' : 'navigation.openMenu',
            )}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="text-2xl" aria-hidden="true">
              {isMenuOpen ? '×' : '☰'}
            </span>
          </button>
          <nav
            aria-label={t('navigation.label')}
            id={menuId}
            className={`site-navbar__mobile-menu items-center gap-4 ${
              isMenuOpen ? 'flex' : 'hidden'
            } md:flex`}
          >
            {!routeModule && !isExperienceEntryRoute && (
              <>
                <Tooltip text={t('navigation.exploreMap')}>
                  <Link
                    to="/explore"
                    className={NAVBAR_ITEM_CLASS}
                    aria-label={t('navigation.exploreMap')}
                    aria-current={pathname === '/explore' ? 'page' : undefined}
                  >
                    <MapIcon className="size-6" />
                    <span className="site-navbar__mobile-label">
                      {t('navigation.exploreMap')}
                    </span>
                  </Link>
                </Tooltip>
                <Tooltip text={t('navigation.flyoverMap')}>
                  <Link
                    to="/explore?flyover=true"
                    className={NAVBAR_ITEM_CLASS}
                    aria-label={t('navigation.flyoverMap')}
                  >
                    <PlaneIcon className="size-6" />
                    <span className="site-navbar__mobile-label">
                      {t('navigation.flyoverMap')}
                    </span>
                  </Link>
                </Tooltip>
              </>
            )}
            <Tooltip text={t('navigation.baseCamp')}>
              <Link
                to="/base-camp"
                className={NAVBAR_ITEM_CLASS}
                aria-label={t('navigation.baseCamp')}
                aria-current={pathname === '/base-camp' ? 'page' : undefined}
              >
                <TentIcon className="size-6" />
                <span className="site-navbar__mobile-label">
                  {t('navigation.baseCamp')}
                </span>
              </Link>
            </Tooltip>
            {!isExperienceEntryRoute && (
              <Tooltip text={tJournal('openLabel')}>
                <button
                  type="button"
                  data-tutorial="journal-button"
                  className={NAVBAR_ITEM_CLASS}
                  aria-label={tJournal('openLabel')}
                  onClick={() =>
                    openJournal(pathname.match(/^\/expeditions\/([^/]+)/)?.[1])
                  }
                >
                  <JournalIcon className="size-6" />
                  <span className="site-navbar__mobile-label">
                    {tJournal('open')}
                  </span>
                </button>
              </Tooltip>
            )}
            <CurrentExpeditionDropdown />
            {!routeModule && (
              <Tooltip text={profileDisplayName}>
                <Link
                  to="/profile"
                  className={`${NAVBAR_ITEM_CLASS} site-navbar__profile-item overflow-hidden`}
                  aria-label={t('navigation.profile')}
                  aria-current={pathname === '/profile' ? 'page' : undefined}
                >
                  <img
                    src={avatarUrl}
                    alt=""
                    className="site-navbar__profile-avatar object-cover"
                    onError={handleAvatarImageError}
                    referrerPolicy="no-referrer"
                  />
                  <span className="site-navbar__mobile-label">
                    {profileDisplayName}
                  </span>
                </Link>
              </Tooltip>
            )}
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
