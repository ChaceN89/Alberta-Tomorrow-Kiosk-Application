/**
  File: ProfileInfoSection.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Group account details, profile editing, and log in/out actions.

  Usage:
  - Rendered as the first section on the profile page.

  Notes:
  - The shared summary is also used by the logged-in login page.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link, useNavigate } from 'react-router-dom'

// Application code
import { useAuth } from '@/auth/useAuth'
import { AccountProfileSummary } from './AccountProfileSummary'
import { ProfileEditor } from './ProfileEditor'

export function ProfileInfoSection() {
  const { t } = useTranslation('account')
  const { user, isLoading, signOut } = useAuth()
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logOutError, setLogOutError] = useState('')

  const handleLogOut = async () => {
    setIsLoggingOut(true)
    setLogOutError('')

    try {
      await signOut()
      navigate('/', { replace: true })
    } catch (error) {
      console.error('Failed to log out from the profile page.', error)
      setLogOutError(t('profile.logOutError'))
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <section className="panel space-y-5">
      <AccountProfileSummary />
      <div className="flex flex-wrap gap-3">
        <ProfileEditor />
        {!isLoading && !user && (
          <Link className="button-secondary" to="/login">
            {t('profile.logIn')}
          </Link>
        )}
        {!isLoading && user && (
          <button
            type="button"
            className="button-secondary"
            disabled={isLoggingOut}
            onClick={() => void handleLogOut()}
          >
            {isLoggingOut ? t('profile.loggingOut') : t('profile.logOut')}
          </button>
        )}
      </div>
      {logOutError && (
        <p role="alert" className="text-sm text-red-700">
          {logOutError}
        </p>
      )}
    </section>
  )
}
