/**
  File: ProfilePage.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Compose the account, teacher, preference, and local data sections.

  Usage:
  - Rendered by the application router at /profile.

  Notes:
  - Profile editing and account-backed settings are not implemented yet.
 */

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

  return (
    <section className="mx-auto max-w-3xl space-y-8">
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
  )
}
