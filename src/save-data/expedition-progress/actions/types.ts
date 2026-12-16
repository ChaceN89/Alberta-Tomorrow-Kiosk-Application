/**
  File: types.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the callbacks progress actions use to save changes and publish events.

  Usage:
  - The progress provider supplies these callbacks to every action.

  Notes:
  - Actions stay pure functions of the current progress plus these callbacks.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import type {
  CheckpointReached,
  ExpeditionProgressChange,
  ExpeditionProgressData,
} from '../types'

export type CommitProgress = (next: ExpeditionProgressData) => void

export type NotifyProgressChange = (
  module: LearningModule,
  kind: ExpeditionProgressChange['kind'],
  next: ExpeditionProgressData,
) => void

export type NotifyCheckpointReached = (event: CheckpointReached) => void
