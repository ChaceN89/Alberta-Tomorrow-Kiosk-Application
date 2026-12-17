/**
  File: ExperienceHomePage.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Let learners choose a shared account or local browser experience.

  Usage:
  - Rendered by the application router at /.

  Notes:
  - Local play preserves the app's existing browser-stored progress.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { useNavigate } from 'react-router-dom'

// Application code
import { useAuth } from '@/auth/useAuth'
import { ContinueLocallySection } from '@/components/experience-home/ContinueLocallySection'
import { ExperienceAccountOptions } from '@/components/experience-home/ExperienceAccountOptions'
import { ExperienceHomeBranding } from '@/components/experience-home/ExperienceHomeBranding'

export function ExperienceHomePage() {
  const { t } = useTranslation('account')
  const { user, isLoading, hasError, refreshUser, signOut } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isContinuingLocally, setIsContinuingLocally] = useState(false)

  const continueLocally = async () => {
    setError('')
    setIsContinuingLocally(true)

    try {
      if (user) await signOut()
      navigate('/base-camp')
    } catch (logOutError) {
      console.error('Failed to log out before continuing locally.', logOutError)
      setError(t('home.logOutError'))
    } finally {
      setIsContinuingLocally(false)
    }
  }

  return (
    <section className="grid min-h-[65dvh] place-items-center">
      <div className="panel w-full max-w-xl space-y-6 text-center">
        <ExperienceHomeBranding />
        <ExperienceAccountOptions
          isLoading={isLoading}
          hasError={hasError}
          username={user?.username ?? null}
          onRetry={() => void refreshUser()}
        />

        {!isLoading && (
          <ContinueLocallySection
            hasAccount={Boolean(user)}
            isContinuing={isContinuingLocally}
            error={error}
            onContinue={() => void continueLocally()}
          />
        )}
      </div>
    </section>
  )
}
