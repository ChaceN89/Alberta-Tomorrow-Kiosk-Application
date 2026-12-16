/**
  File: DeveloperIdentity.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Identify the current account or local explorer in the developer menu.

  Usage:
  - Render below the developer menu heading.

  Notes:
  - Uses the same profile-name and avatar fallbacks as the profile page.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useAccountProfile } from '@/auth/useAccountProfile'
import { useAuth } from '@/auth/useAuth'

export function DeveloperIdentity() {
  const { t } = useTranslation('development')
  const { user, isLoading: isAuthLoading } = useAuth()
  const { profile, avatarUrl, handleAvatarImageError } = useAccountProfile()

  const displayName = isAuthLoading
    ? t('developerIdentity.loading')
    : [profile?.firstName, profile?.lastName]
        .filter((name): name is string => Boolean(name))
        .join(' ') ||
      user?.username ||
      t('developerIdentity.localExplorer')

  return (
    <div className="flex min-w-0 items-center gap-2 border-b border-line px-2 pb-3">
      <img
        src={avatarUrl}
        alt=""
        aria-hidden="true"
        className="size-6 shrink-0 rounded-full border border-line object-cover"
        onError={handleAvatarImageError}
        referrerPolicy="no-referrer"
      />
      <span className="min-w-0 truncate text-sm font-medium">
        {displayName}
      </span>
    </div>
  )
}
