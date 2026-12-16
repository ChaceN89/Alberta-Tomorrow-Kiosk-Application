/**
  File: ExperienceAccountOptions.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Show account-dependent choices and account-check recovery.

  Usage:
  - Rendered below the branding on ExperienceHomePage.

  Notes:
  - Authentication state and retry behavior are supplied by the page.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

type ExperienceAccountOptionsProps = {
  isLoading: boolean
  hasError: boolean
  username: string | null
  onRetry: () => void
}

export function ExperienceAccountOptions({
  isLoading,
  hasError,
  username,
  onRetry,
}: ExperienceAccountOptionsProps) {
  const { t } = useTranslation('account')

  return (
    <>
      {isLoading ? (
        <p role="status" className="text-muted">
          {t('home.checkingAccount')}
        </p>
      ) : username ? (
        <div className="space-y-3">
          <Link className="button w-full" to="/base-camp">
            {t('home.continueAs', { name: username })}
          </Link>
          <Link className="button-secondary w-full" to="/login">
            {t('home.manageAccount')}
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          <Link className="button w-full" to="/login">
            {t('home.logIn')}
          </Link>
          <Link className="button-secondary w-full" to="/register">
            {t('home.register')}
          </Link>
        </div>
      )}

      {hasError && (
        <div role="alert" className="space-y-2 text-sm text-muted">
          <p>{t('home.accountCheckError')}</p>
          <button type="button" className="text-link mx-auto" onClick={onRetry}>
            {t('home.retry')}
          </button>
        </div>
      )}
    </>
  )
}
