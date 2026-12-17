/**
  File: RegisterPage.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Explain that registration is currently completed through Alberta Tomorrow Simulator.

  Usage:
  - Rendered by the application router at /register.

  Notes:
  - Expeditions registration is not implemented yet.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { SimulatorAccountLink } from '@/components/account/SimulatorAccountLink'
import { RegistrationWizard } from '@/components/register/RegistrationWizard'

export function RegisterPage() {
  const { t } = useTranslation('account')

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-2">
        <h1>{t('register.title')}</h1>
        <p className="text-muted">{t('register.description')}</p>
      </header>
      <p
        role="status"
        className="rounded-lg border border-line bg-canvas p-4 text-sm"
      >
        {t('register.previewNotice')}
      </p>
      <RegistrationWizard />
      <footer className="space-y-2 text-center text-sm">
        <p className="text-muted">
          {t('register.simulatorPrompt')}{' '}
          <SimulatorAccountLink className="text-link">
            {t('register.simulatorLink')}
          </SimulatorAccountLink>
        </p>
        <p className="text-muted">
          {t('register.existingAccount')}{' '}
          <Link className="text-link" to="/login">
            {t('register.logIn')}
          </Link>
        </p>
      </footer>
    </section>
  )
}
