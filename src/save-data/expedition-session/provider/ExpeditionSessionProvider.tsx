/**
  File: ExpeditionSessionProvider.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Own the saved expedition session and persist it through the selected repository.

  Usage:
  - Wrap application consumers and provide a loading fallback while the session loads.

  Notes:
  - Writes are queued so a slow save never overwrites a newer one.
  - Reporting the same destination again keeps the saved session unchanged.
 */

// React
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'

// Application code
import type { ModuleDestination } from '@/modules/destination'
import { localStorageExpeditionSessionRepository } from '../repository/localStorageExpeditionSessionRepository'
import type { ExpeditionSessionRepository } from '../repository/ExpeditionSessionRepository'
import { emptyExpeditionSession, type ExpeditionSession } from '../types'
import {
  ExpeditionSessionContext,
  type ExpeditionSessionContextValue,
} from './useExpeditionSession'

type ExpeditionSessionProviderProps = {
  children: ReactNode
  fallback?: ReactNode
  // Keep the repository stable for this provider's lifetime.
  repository?: ExpeditionSessionRepository
}

export function ExpeditionSessionProvider({
  children,
  fallback = null,
  repository = localStorageExpeditionSessionRepository,
}: ExpeditionSessionProviderProps) {
  const [session, setSession] = useState<ExpeditionSession>(
    emptyExpeditionSession,
  )
  const [loadedRepository, setLoadedRepository] =
    useState<ExpeditionSessionRepository | null>(null)
  const sessionRef = useRef<ExpeditionSession>(emptyExpeditionSession)
  const writeQueueRef = useRef(Promise.resolve())
  const isReady = loadedRepository === repository

  // Hydrate the session before exposing pages that read or report it.
  useEffect(() => {
    let isCurrent = true

    void repository
      .load()
      .then((result) => {
        if (!isCurrent) return

        sessionRef.current = result.session
        setSession(result.session)
        setLoadedRepository(repository)
      })
      .catch((error: unknown) => {
        console.error('Failed to load the expedition session.', error)
        if (isCurrent) setLoadedRepository(repository)
      })

    return () => {
      isCurrent = false
    }
  }, [repository])

  const commitSession = useCallback(
    (next: ExpeditionSession) => {
      sessionRef.current = next
      setSession(next)
      writeQueueRef.current = writeQueueRef.current
        .then(() => repository.save(next))
        .then(
          () => undefined,
          (error: unknown) => {
            console.error('Failed to save the expedition session.', error)
          },
        )
    },
    [repository],
  )

  const reportDestination = useCallback(
    (moduleId: string, destination: ModuleDestination) => {
      const current = sessionRef.current
      const saved = current.destinations[moduleId]

      if (
        current.activeModuleId === moduleId &&
        saved &&
        JSON.stringify(saved.destination) === JSON.stringify(destination)
      ) {
        return
      }

      commitSession({
        activeModuleId: moduleId,
        destinations: {
          ...current.destinations,
          [moduleId]: { destination, updatedAt: new Date().toISOString() },
        },
      })
    },
    [commitSession],
  )

  const clearSession = useCallback(async () => {
    try {
      await writeQueueRef.current
      const isCleared = await repository.clear()
      sessionRef.current = emptyExpeditionSession
      setSession(emptyExpeditionSession)
      return isCleared
    } catch (error) {
      console.error('Failed to clear the expedition session.', error)
      return false
    }
  }, [repository])

  const stopTrackingExpedition = useCallback(
    (moduleId: string) => {
      const current = sessionRef.current
      const remaining = { ...current.destinations }
      delete remaining[moduleId]

      commitSession({
        activeModuleId:
          current.activeModuleId === moduleId ? null : current.activeModuleId,
        destinations: remaining,
      })
    },
    [commitSession],
  )

  const contextValue = useMemo<ExpeditionSessionContextValue>(
    () => ({
      session,
      reportDestination,
      stopTrackingExpedition,
      clearSession,
    }),
    [session, reportDestination, stopTrackingExpedition, clearSession],
  )

  return isReady ? (
    <ExpeditionSessionContext.Provider value={contextValue}>
      {children}
    </ExpeditionSessionContext.Provider>
  ) : (
    fallback
  )
}
