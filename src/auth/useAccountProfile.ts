/**
  File: useAccountProfile.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Read the shared account profile and avatar state.

  Usage:
  - Called by account-facing pages and the navbar inside AccountProfileProvider.

  Notes:
  - Throws when used outside its provider.
 */

// React
import { useContext } from 'react'

// Application code
import { AccountProfileContext } from './accountProfileContext'

export function useAccountProfile() {
  const value = useContext(AccountProfileContext)
  if (!value) {
    throw new Error(
      'useAccountProfile must be used within AccountProfileProvider.',
    )
  }
  return value
}
