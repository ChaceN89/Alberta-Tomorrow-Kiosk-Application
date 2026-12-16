/**
  File: ContinueLocallySection.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Offer browser-local play and report a failed account logout.

  Usage:
  - Rendered by ExperienceHomePage after the account state is checked.

  Notes:
  - Local play preserves the app's existing browser-stored progress.
 */

// Localization
import { useTranslation } from 'react-i18next'

type ContinueLocallySectionProps = {
  hasAccount: boolean
  isContinuing: boolean
  error: string
  onContinue: () => void
}

export function ContinueLocallySection({
  hasAccount,
  isContinuing,
  error,
  onContinue,
}: ContinueLocallySectionProps) {
  const { t } = useTranslation('account')

  return (
    <div className="space-y-3 border-t border-line pt-5">
      <button
        type="button"
        className="button-secondary w-full"
        disabled={isContinuing}
        onClick={onContinue}
      >
        {hasAccount
          ? t('home.logOutAndContinueLocally')
          : t('home.continueLocally')}
      </button>
      <p className="text-sm text-muted">{t('home.localExplanation')}</p>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
