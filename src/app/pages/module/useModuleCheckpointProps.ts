/**
  File: useModuleCheckpointProps.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Bind the expedition progress functions to one module so pages only pass checkpoint ids.
  - Start the expedition when a destination page for the module opens.

  Usage:
  - Used by the activity, quiz, and fieldwork pages to build their ModuleCheckpointProps.

  Notes:
  - Returned callbacks are stable between renders as long as the module and progress actions stay the same.
 */

// React
import { useCallback, useEffect } from 'react'

// Application code
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import type { LearningModule, ModuleCheckpointProps } from '@/modules/types'

export function useModuleCheckpointProps(
  module: LearningModule,
): ModuleCheckpointProps {
  const {
    startExpedition,
    reachCheckpoint,
    unlockEntry,
    getReachedCheckpoints,
    isCheckpointReached,
  } = useExpeditionProgress()

  const reachModuleCheckpoint = useCallback(
    (checkpointId: string) => reachCheckpoint(module.id, checkpointId),
    [reachCheckpoint, module.id],
  )

  const unlockModuleEntry = useCallback(
    (entryId: string) => unlockEntry(module.id, entryId),
    [module.id, unlockEntry],
  )

  const checkCheckpoint = useCallback(
    (checkpointId: string) => isCheckpointReached(module.id, checkpointId),
    [isCheckpointReached, module.id],
  )

  // Opening any destination page begins the expedition if it has not started.
  useEffect(() => {
    startExpedition(module.id)
  }, [module.id, startExpedition])

  return {
    reachedCheckpoints: getReachedCheckpoints(module.id),
    reachCheckpoint: reachModuleCheckpoint,
    isCheckpointReached: checkCheckpoint,
    unlockEntry: unlockModuleEntry,
  }
}
