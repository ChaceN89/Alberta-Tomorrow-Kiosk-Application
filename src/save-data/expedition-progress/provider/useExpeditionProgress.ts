/**
  File: useExpeditionProgress.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Expose learner-facing checkpoint, discovery, and journal-entry-step operations.

  Usage:
  - Use within ExpeditionProgressProvider from modules, journal UI, or shared UI.

  Notes:
  - Exposes learner-facing progress operations; developer mutations use a separate hook.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { LearningModule } from '@/modules/types'
import type {
  CheckpointReached,
  ExpeditionProgress,
  ExpeditionProgressChange,
  ExpeditionProgressData,
} from '../types'

// Define the shape of the expedition progress context value.
export type ExpeditionProgressContextValue = {
  progress: ExpeditionProgressData
  isStorageAvailable: boolean
  resetExpeditionProgress: () => Promise<boolean>
  subscribeToChanges: (
    listener: (change: ExpeditionProgressChange) => void,
  ) => () => void
  subscribeToCheckpointReached: (
    listener: (event: CheckpointReached) => void,
  ) => () => void
  startExpedition: (moduleId: string) => void // Mark the start of an expedition for the given module.
  reachCheckpoint: (moduleId: string, checkpointId: string) => void // Save the checkpoint the first time and publish a reached event every time.
  unlockEntry: (moduleId: string, entryId: string) => void // Reveal a journal entry before any of its checkpoints are reached.
  isCheckpointReached: (moduleId: string, checkpointId: string) => boolean
  isEntryComplete: (moduleId: string, entryId: string) => boolean // True once every required checkpoint of the entry is reached.
  isEntryUnlocked: (moduleId: string, entryId: string) => boolean // True once the entry is explicitly unlocked or a required checkpoint is reached.
  getReachedCheckpoints: (moduleId: string) => readonly string[] // Every checkpoint saved for the module, including optional discoveries.
  getExpeditionProgress: (module: LearningModule) => ExpeditionProgress // Get the overall expedition progress for the given module.
}

// Create the expedition progress context with a default value of null.
export const ExpeditionProgressContext =
  createContext<ExpeditionProgressContextValue | null>(null)

// Read the expedition progress context or report a missing provider.
export function useExpeditionProgress() {
  const context = useContext(ExpeditionProgressContext)

  if (!context) {
    throw new Error(
      'useExpeditionProgress must be used within an ExpeditionProgressProvider.',
    )
  }

  return context
}
