/**
  File: AccountProfileProvider.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Share the signed-in user's account details and avatar across the application.

  Usage:
  - Wrap authenticated application content and consume with useAccountProfile.

  Notes:
  - Guests use a local explorer avatar; accounts without an uploaded image use the default.
 */

// React
import { useCallback, useEffect, useState, type ReactNode } from 'react'

// Application code
import {
  fetchAccountProfile,
  fetchProfileAvatarUrl,
  type AccountProfile,
} from './accountProfileService'
import { AccountProfileContext } from './accountProfileContext'
import { useAuth } from './useAuth'

const DEFAULT_AVATAR_URL = '/default-avatar.png'
const LOCAL_EXPLORER_AVATAR_URL = '/local-explorer-avatar.png'

type AccountProfileState = {
  username: string | null
  profile: AccountProfile | null
  avatarUrl: string
  isLoading: boolean
  hasProfileError: boolean
  hasAvatarError: boolean
}

export function AccountProfileProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: isAuthLoading } = useAuth()
  const username = user?.username ?? null
  const [profileState, setProfileState] = useState<AccountProfileState>({
    username: null,
    profile: null,
    avatarUrl: DEFAULT_AVATAR_URL,
    isLoading: false,
    hasProfileError: false,
    hasAvatarError: false,
  })

  useEffect(() => {
    let isCurrent = true
    if (!username) return

    void fetchAccountProfile(username)
      .then((profile) => {
        if (!isCurrent) return

        setProfileState({
          username,
          profile,
          avatarUrl: DEFAULT_AVATAR_URL,
          isLoading: false,
          hasProfileError: false,
          hasAvatarError: false,
        })

        if (!profile?.avatarKey) return

        void fetchProfileAvatarUrl(profile.avatarKey)
          .then((url) => {
            if (isCurrent) {
              setProfileState((current) =>
                current.username === username
                  ? { ...current, avatarUrl: url }
                  : current,
              )
            }
          })
          .catch((error: unknown) => {
            console.error(
              'Failed to load the Alberta Tomorrow profile avatar.',
              error,
            )
            if (isCurrent) {
              setProfileState((current) =>
                current.username === username
                  ? { ...current, hasAvatarError: true }
                  : current,
              )
            }
          })
      })
      .catch((error: unknown) => {
        console.error(
          'Failed to load the Alberta Tomorrow account profile.',
          error,
        )
        if (isCurrent) {
          setProfileState({
            username,
            profile: null,
            avatarUrl: DEFAULT_AVATAR_URL,
            isLoading: false,
            hasProfileError: true,
            hasAvatarError: false,
          })
        }
      })

    return () => {
      isCurrent = false
    }
  }, [username])

  const isProfileCurrent = profileState.username === username
  const hasAvatarError = isProfileCurrent && profileState.hasAvatarError
  const handleAvatarImageError = useCallback(() => {
    if (!hasAvatarError) {
      console.error(
        'The Alberta Tomorrow profile avatar could not be displayed.',
      )
    }
    setProfileState((current) =>
      current.username === username && !current.hasAvatarError
        ? {
            ...current,
            avatarUrl: DEFAULT_AVATAR_URL,
            hasAvatarError: true,
          }
        : current,
    )
  }, [hasAvatarError, username])
  const avatarUrl = user
    ? isProfileCurrent
      ? profileState.avatarUrl
      : DEFAULT_AVATAR_URL
    : isAuthLoading
      ? DEFAULT_AVATAR_URL
      : isProfileCurrent && hasAvatarError
        ? DEFAULT_AVATAR_URL
        : LOCAL_EXPLORER_AVATAR_URL

  return (
    <AccountProfileContext.Provider
      value={{
        profile: isProfileCurrent ? profileState.profile : null,
        isLoading:
          Boolean(username) && (!isProfileCurrent || profileState.isLoading),
        hasProfileError: isProfileCurrent && profileState.hasProfileError,
        avatarUrl,
        hasAvatarError,
        handleAvatarImageError,
      }}
    >
      {children}
    </AccountProfileContext.Provider>
  )
}
