/**
  File: ProfilePage.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Compose the account, teacher, preference, and local data sections.

  Usage:
  - Rendered by the application router at /profile.

  Notes:
  - Profile editing and account-backed settings are not implemented yet.
 */
// React
import type { MouseEvent } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { LocalExpeditionDataSection } from '@/components/account/LocalExpeditionDataSection'
import { ProfileInfoSection } from '@/components/account/ProfileInfoSection'
import { ProfileMapSettingsSection } from '@/components/account/ProfileMapSettingsSection'
import { ProfilePreferencesSection } from '@/components/account/ProfilePreferencesSection'
import { SimulatorAccountLink } from '@/components/account/SimulatorAccountLink'
import { TeacherStudentsSection } from '@/components/account/TeacherStudentsSection'

export function ProfilePage() {
  const { t } = useTranslation('account')
  const scrollToProfileSection =
    (targetId: string) => (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()
      document.getElementById(targetId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }

  return (
    <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[14rem_minmax(0,48rem)]">
      <nav
        aria-label={t('profile.sectionsNavigation')}
        className="top-20 min-w-0 max-w-full lg:sticky lg:h-[calc(100dvh-7rem)] lg:rounded-xl lg:border lg:border-line lg:bg-surface lg:p-2 lg:shadow-sm"
      >
        <p className="mb-2 hidden px-3 pt-2 font-bold text-pine underline decoration-2 underline-offset-4 lg:block">
          {t('profile.findSettings')}
        </p>
        <ul className="flex w-full min-w-0 gap-2 overflow-x-auto rounded-xl border border-line bg-surface p-2 lg:flex-col lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0">
          <li>
            <a
              className="profile-jump-link"
              href="#profile-preferences"
              onClick={scrollToProfileSection('profile-preferences')}
            >
              {t('profile.preferences')}
            </a>
            <ul className="hidden pl-4 lg:block">
              <li>
                <a
                  className="profile-jump-link profile-jump-link--child"
                  href="#profile-appearance"
                  onClick={scrollToProfileSection('profile-appearance')}
                >
                  {t('profile.appearance')}
                </a>
              </li>
              <li>
                <a
                  className="profile-jump-link profile-jump-link--child"
                  href="#profile-tutorials"
                  onClick={scrollToProfileSection('profile-tutorials')}
                >
                  {t('profile.tutorials')}
                </a>
              </li>
              <li>
                <a
                  className="profile-jump-link profile-jump-link--child"
                  href="#profile-objectives"
                  onClick={scrollToProfileSection('profile-objectives')}
                >
                  {t('profile.objectives')}
                </a>
              </li>
            </ul>
          </li>
          <li>
            <a
              className="profile-jump-link"
              href="#profile-map-settings"
              onClick={scrollToProfileSection('profile-map-settings')}
            >
              {t('profile.mapSettings.title')}
            </a>
          </li>
          <li>
            <a
              className="profile-jump-link"
              href="#profile-reset-data"
              onClick={scrollToProfileSection('profile-reset-data')}
            >
              {t('profile.resetDataNavigation')}
            </a>
          </li>
        </ul>
      </nav>
      <section className="min-w-0 space-y-8">
        <div className="space-y-2">
          <h1>{t('profile.title')}</h1>
          <p className="text-muted">{t('profile.sharedProfile')}</p>
          <p className="text-sm text-muted">
            {t('profile.simulatorLogInPrompt')}{' '}
            <SimulatorAccountLink className="text-link">
              {t('profile.simulatorLogInLink')}
            </SimulatorAccountLink>
          </p>
        </div>

        <ProfileInfoSection />
        <TeacherStudentsSection />
        <ProfilePreferencesSection />
        <ProfileMapSettingsSection />
        <LocalExpeditionDataSection />
      </section>
    </div>
  )
}
