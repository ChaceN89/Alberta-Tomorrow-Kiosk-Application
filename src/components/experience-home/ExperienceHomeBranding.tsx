/**
  File: ExperienceHomeBranding.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Present the Alberta Tomorrow identity and experience chooser introduction.

  Usage:
  - Rendered at the top of ExperienceHomePage.

  Notes:
  - All visible copy is provided by the account locale.
 */

// Localization
import { useTranslation } from 'react-i18next'

export function ExperienceHomeBranding() {
  const { t } = useTranslation('account')

  return (
    <>
      <img
        src="/ab_tomorrow_logo.png"
        alt={t('home.logoAlt')}
        className="mx-auto max-h-24 w-auto"
      />
      <div className="space-y-2">
        <p className="font-semibold text-pine">{t('home.eyebrow')}</p>
        <h1>{t('home.title')}</h1>
        <p className="text-muted">{t('home.description')}</p>
      </div>
    </>
  )
}
