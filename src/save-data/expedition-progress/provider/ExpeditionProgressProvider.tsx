/**
  File: ExpeditionProgressProvider.tsx | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Own expedition progress state and persist it through the selected repository.
  - Publish progress changes and checkpoint-reached events to subscribers.

  Usage:
  - Wrap application consumers and provide a loading fallback while data loads.

  Notes:
  - Journal presentation and notifications are handled by the journal feature.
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
import type { LearningModule } from '@/modules/types'
import { localStorageExpeditionProgressRepository } from '../repository/localStorageExpeditionProgressRepository'
import type { ExpeditionProgressRepository } from '../repository/ExpeditionProgressRepository'
import * as progressActions from '../actions'
import {
  ExpeditionProgressContext,
  type ExpeditionProgressContextValue,
} from './useExpeditionProgress'
import { ExpeditionProgressDevToolsContext } from '../development/useExpeditionProgressDevTools'
import { useExpeditionProgressDevToolsActions } from '../development/useExpeditionProgressDevToolsActions'
import type {
  CheckpointReached,
  ExpeditionProgressChange,
  ExpeditionProgressData,
} from '../types'

type ExpeditionProgressProviderProps = {
  children: ReactNode
  fallback?: ReactNode
  // Keep the repository stable for this provider's lifetime.
  repository?: ExpeditionProgressRepository
}

// Initialize progress from the selected repository and expose feature actions.
export function ExpeditionProgressProvider({
  children,
  fallback = null,
  repository = localStorageExpeditionProgressRepository,
}: ExpeditionProgressProviderProps) {
  const [progress, setProgress] = useState<ExpeditionProgressData>({})
  const [isStorageAvailable, setIsStorageAvailable] = useState(true)
  const [loadedRepository, setLoadedRepository] =
    useState<ExpeditionProgressRepository | null>(null)
  const isReady = loadedRepository === repository
  const progressRef = useRef<ExpeditionProgressData>({})
  const writeSequenceRef = useRef(0)
  const writeQueueRef = useRef(Promise.resolve())
  const listenersRef = useRef(
    new Set<(change: ExpeditionProgressChange) => void>(),
  )
  const reachedListenersRef = useRef(
    new Set<(event: CheckpointReached) => void>(),
  )

  // Hydrate the provider before exposing pages that read or update progress.
  useEffect(() => {
    let isCurrent = true
    writeSequenceRef.current += 1

    void repository
      .load()
      .then((result) => {
        if (!isCurrent) return

        progressRef.current = result.progress
        setProgress(result.progress)
        setIsStorageAvailable(result.isAvailable)
        setLoadedRepository(repository)
      })
      .catch((error: unknown) => {
        console.error('Failed to load expedition progress.', error)
        if (!isCurrent) return

        setIsStorageAvailable(false)
        setLoadedRepository(repository)
      })

    return () => {
      isCurrent = false
    }
  }, [repository])

  // Update the in-memory snapshot and persist the new progress.
  const commitProgress = useCallback(
    (next: ExpeditionProgressData) => {
      progressRef.current = next
      setProgress(next)
      const writeSequence = ++writeSequenceRef.current
      const write = writeQueueRef.current.then(() => repository.save(next))
      writeQueueRef.current = write.then(
        () => undefined,
        () => undefined,
      )

      void write
        .then((isAvailable) => {
          if (writeSequence === writeSequenceRef.current) {
            setIsStorageAvailable(isAvailable)
          }
        })
        .catch((error: unknown) => {
          console.error('Failed to save expedition progress.', error)
          if (writeSequence === writeSequenceRef.current) {
            setIsStorageAvailable(false)
          }
        })
    },
    [repository],
  )

  // Publish a progress event with the module's latest derived status.
  const notifyChange = useCallback(
    (
      module: LearningModule,
      kind: ExpeditionProgressChange['kind'],
      next: ExpeditionProgressData,
    ) => {
      const change = {
        moduleId: module.id,
        kind,
        progress: progressActions.getModuleProgress(module, next),
      }

      for (const listener of listenersRef.current) {
        listener(change)
      }
    },
    [],
  )

  // Register a subscriber for expedition progress changes.
  const subscribeToChanges = useCallback(
    (listener: (change: ExpeditionProgressChange) => void) => {
      listenersRef.current.add(listener)
      return () => listenersRef.current.delete(listener)
    },
    [],
  )

  // Register a subscriber for checkpoint-reached events, including repeat visits.
  const subscribeToCheckpointReached = useCallback(
    (listener: (event: CheckpointReached) => void) => {
      reachedListenersRef.current.add(listener)
      return () => reachedListenersRef.current.delete(listener)
    },
    [],
  )

  const notifyCheckpointReached = useCallback((event: CheckpointReached) => {
    for (const listener of reachedListenersRef.current) {
      listener(event)
    }
  }, [])

  // Start the specified expedition if it has not started yet.
  const startExpedition = useCallback(
    (moduleId: string) =>
      progressActions.startExpedition(
        moduleId,
        progressRef.current,
        commitProgress,
        notifyChange,
      ),
    [commitProgress, notifyChange],
  )

  // Record that a checkpoint was reached; repeat visits still publish an event.
  const reachCheckpoint = useCallback(
    (moduleId: string, checkpointId: string) => {
      progressActions.reachCheckpoint(
        moduleId,
        checkpointId,
        progressRef.current,
        commitProgress,
        notifyChange,
        notifyCheckpointReached,
      )
    },
    [commitProgress, notifyChange, notifyCheckpointReached],
  )

  // Reveal a journal entry before any of its checkpoints are reached.
  const unlockEntry = useCallback(
    (moduleId: string, entryId: string) => {
      progressActions.unlockEntry(
        moduleId,
        entryId,
        progressRef.current,
        commitProgress,
        notifyChange,
      )
    },
    [commitProgress, notifyChange],
  )

  // Check whether a checkpoint is present in the saved progress.
  const isCheckpointReached = useCallback(
    (moduleId: string, checkpointId: string) =>
      progressActions.isCheckpointReached(progress, moduleId, checkpointId),
    [progress],
  )

  const isEntryComplete = useCallback(
    (moduleId: string, entryId: string) =>
      progressActions.isEntryComplete(progress, moduleId, entryId),
    [progress],
  )

  const isEntryUnlocked = useCallback(
    (moduleId: string, entryId: string) =>
      progressActions.isEntryUnlocked(progress, moduleId, entryId),
    [progress],
  )

  // Get the saved checkpoint ids for one module.
  const getReachedCheckpoints = useCallback(
    (moduleId: string) =>
      progressActions.getReachedCheckpoints(progress, moduleId),
    [progress],
  )

  // Derive the completion summary for one module.
  const getExpeditionProgress = useCallback(
    (module: LearningModule) =>
      progressActions.getExpeditionProgress(module, progress),
    [progress],
  )

  const clearProgress = useCallback(async () => {
    try {
      await writeQueueRef.current
      return await repository.clear()
    } catch (error) {
      console.error('Failed to clear expedition progress.', error)
      return false
    }
  }, [repository])

  const resetProgress = useCallback((available: boolean) => {
    writeSequenceRef.current += 1
    progressRef.current = {}
    setProgress({})
    setIsStorageAvailable(available)
  }, [])

  const resetExpeditionProgress = useCallback(async () => {
    const available = await clearProgress()
    resetProgress(available)
    return available
  }, [clearProgress, resetProgress])

  // Memoize the state and action interface exposed to consumers.
  const contextValue = useMemo<ExpeditionProgressContextValue>(
    () => ({
      progress,
      isStorageAvailable,
      resetExpeditionProgress,
      subscribeToChanges,
      subscribeToCheckpointReached,
      startExpedition,
      reachCheckpoint,
      unlockEntry,
      isCheckpointReached,
      isEntryComplete,
      isEntryUnlocked,
      getReachedCheckpoints,
      getExpeditionProgress,
    }),
    [
      progress,
      isStorageAvailable,
      resetExpeditionProgress,
      subscribeToChanges,
      subscribeToCheckpointReached,
      startExpedition,
      reachCheckpoint,
      unlockEntry,
      isCheckpointReached,
      isEntryComplete,
      isEntryUnlocked,
      getReachedCheckpoints,
      getExpeditionProgress,
    ],
  )

  const devToolsContextValue = useExpeditionProgressDevToolsActions({
    progressRef,
    commitProgress,
    reachCheckpoint,
    notifyChange,
    clearProgress,
    resetProgress,
  })

  return isReady ? (
    <ExpeditionProgressContext.Provider value={contextValue}>
      <ExpeditionProgressDevToolsContext.Provider value={devToolsContextValue}>
        {children}
      </ExpeditionProgressDevToolsContext.Provider>
    </ExpeditionProgressContext.Provider>
  ) : (
    fallback
  )
}
