/**
  File: AuthProvider.tsx | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Expose shared Cognito login state and actions to routed pages.

  Usage:
  - Wrap application routes in AuthProvider.

  Notes:
  - Account data synchronization is intentionally separate and not implemented here.
 */

// Amplify
import {
  fetchAuthSession,
  getCurrentUser,
  signIn as cognitoSignIn,
  signOut as cognitoSignOut,
} from 'aws-amplify/auth'

// React
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

// Application code
import { AuthContext, type AuthenticatedUser } from './useAuth'

// Initialization
import './configureAmplify'

async function loadAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const session = await fetchAuthSession()
  return session.tokens?.accessToken ? getCurrentUser() : null
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const refreshUser = useCallback(async () => {
    setIsLoading(true)
    setHasError(false)

    try {
      setUser(await loadAuthenticatedUser())
    } catch (error) {
      console.error('Failed to check the Cognito login state.', error)
      setHasError(true)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    let isCurrent = true

    void loadAuthenticatedUser()
      .then((currentUser) => {
        if (!isCurrent) return
        setUser(currentUser)
        setHasError(false)
      })
      .catch((error: unknown) => {
        console.error('Failed to check the Cognito login state.', error)
        if (!isCurrent) return
        setHasError(true)
        setUser(null)
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false)
      })

    return () => {
      isCurrent = false
    }
  }, [])

  const signIn = useCallback(
    async (username: string, password: string) => {
      const result = await cognitoSignIn({ username, password })
      if (result.isSignedIn) await refreshUser()
      return result
    },
    [refreshUser],
  )

  const signOut = useCallback(async () => {
    await cognitoSignOut()
    setUser(null)
    setHasError(false)
  }, [])

  const value = useMemo(
    () => ({ user, isLoading, hasError, refreshUser, signIn, signOut }),
    [user, isLoading, hasError, refreshUser, signIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
