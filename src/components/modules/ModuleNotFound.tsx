/**
  File: ModuleNotFound.tsx | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Explain when a requested learning module cannot be found.

  Usage:
  - Module shared UI is used by module pages.

  Notes:
  - None.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

export function ModuleNotFound() {
  const { t } = useTranslation('global')

  return (
    <div className="grid h-full min-h-80 place-items-center p-6">
      <section className="panel w-full max-w-2xl space-y-5 text-center">
        <h1>{t('moduleNotFound.title')}</h1>
        <p>{t('moduleNotFound.description')}</p>
        <Link to="/base-camp" className="button">
          {t('navigation.returnHome')}
        </Link>
      </section>
    </div>
  )
}
