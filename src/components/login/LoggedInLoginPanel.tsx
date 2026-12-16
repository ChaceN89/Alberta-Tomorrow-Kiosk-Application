/**
  File: LoggedInLoginPanel.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show shared account information and next steps after login.

  Usage:
  - Rendered by LoginPage when an account is signed in.

  Notes:
  - Account-data transfer remains unavailable until its save API exists.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { AccountProfileSummary } from '@/components/account/AccountProfileSummary'

export function LoggedInLoginPanel() {
  const { t } = useTranslation('account')

  return (
    <>
      <div className="space-y-2 text-center">
        <h1>{t('login.loggedInTitle')}</h1>
      </div>
      <AccountProfileSummary />
      <button type="button" className="button-secondary w-full" disabled>
        {t('login.transferComingSoon')}
      </button>
      <p className="text-sm text-muted">{t('login.transferExplanation')}</p>
      <Link className="button w-full" to="/base-camp">
        {t('login.continue')}
      </Link>
    </>
  )
}
