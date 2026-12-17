/**
  File: accountProfileContext.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Define shared state for the authenticated account profile.

  Usage:
  - Imported by AccountProfileProvider and useAccountProfile.

  Notes:
  - None.
 */

// React
import { createContext } from 'react'

// Application code
import type { AccountProfile } from './accountProfileService'

export type AccountProfileContextValue = {
  profile: AccountProfile | null
  isLoading: boolean
  hasProfileError: boolean
  avatarUrl: string
  hasAvatarError: boolean
  handleAvatarImageError: () => void
}

export const AccountProfileContext =
  createContext<AccountProfileContextValue | null>(null)
