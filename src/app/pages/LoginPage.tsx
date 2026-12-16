/**
  File: LoginPage.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Compose the login form or signed-in account view.

  Usage:
  - Rendered by the application router at /login.

  Notes:
  - Form behavior and authenticated content live in focused components.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useAuth } from '@/auth/useAuth'
import { SimulatorAccountLink } from '@/components/account/SimulatorAccountLink'
import { LoggedInLoginPanel } from '@/components/login/LoggedInLoginPanel'
import { LoginForm } from '@/components/login/LoginForm'

export function LoginPage() {
  const { t } = useTranslation('account')
  const { user, isLoading } = useAuth()

  return (
    <section className="grid min-h-[65dvh] place-items-center">
      <div
        className={`panel w-full ${user ? 'max-w-3xl' : 'max-w-lg'} space-y-6`}
      >
        {isLoading ? (
          <p role="status" className="text-center text-muted">
            {t('login.checkingAccount')}
          </p>
        ) : user ? (
          <LoggedInLoginPanel />
        ) : (
          <>
            <LoginForm />
            <p className="text-center text-sm text-muted">
              {t('login.noAccount')}{' '}
              <Link className="text-link" to="/register">
                {t('login.register')}
              </Link>
            </p>
          </>
        )}

        <aside className="space-y-2 border-t border-line pt-5 text-sm">
          <p className="font-semibold">{t('login.sharedAccountTitle')}</p>
          <p className="text-muted">{t('login.sharedAccountDescription')}</p>
          <SimulatorAccountLink className="text-link">
            {t('login.simulatorLink')}
          </SimulatorAccountLink>
        </aside>
      </div>
    </section>
  )
}
