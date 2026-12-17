/**
  File: useAuth.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Define the shared Cognito authentication context and consumer hook.

  Usage:
  - Imported by AuthProvider and account-facing pages.

  Notes:
  - Keep account profile and expedition save data behind separate services.
 */

// React
import { createContext, useContext } from 'react'

// Amplify
import type { getCurrentUser, signIn } from 'aws-amplify/auth'

export type AuthenticatedUser = Awaited<ReturnType<typeof getCurrentUser>>
export type SignInResult = Awaited<ReturnType<typeof signIn>>

export type AuthContextValue = {
  user: AuthenticatedUser | null
  isLoading: boolean
  hasError: boolean
  refreshUser: () => Promise<void>
  signIn: (username: string, password: string) => Promise<SignInResult>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used within AuthProvider.')
  return value
}
