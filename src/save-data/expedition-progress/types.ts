/**
  File: types.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define checkpoint, unlocked-entry, and expedition status data.

  Usage:
  - Save-data providers and consumers share these domain types.

  Notes:
  - This is the persisted domain shape; repository details live separately.
  - Journal entries and their completion are derived from checkpoints, never stored.
 */
// Persisted progress for one module's expedition.
export type ExpeditionRecord = {
  startedAt: string // ISO 8601 timestamp when the expedition record was first created.
  checkpoints: Record<string, string> // Every checkpoint reached, mapped to the ISO 8601 timestamp of its first visit.
  unlockedEntries: Record<string, string> // Journal entries revealed before any of their checkpoints were reached.
}

// Saved expedition records indexed by module ID.
export type ExpeditionProgressData = Record<string, ExpeditionRecord>

// Derived journal-entry counts and lifecycle status for one expedition.
export type ExpeditionProgress = {
  completed: number // Number of this module's journal entries completed.
  total: number // Number of journal entries configured for this module.
  status: 'notStarted' | 'inProgress' | 'complete' // Whether the expedition has not started, is underway, or is complete.
}

// Notification emitted when an expedition record is created or an entry completes.
export type ExpeditionProgressChange = {
  moduleId: string // ID of the module whose saved progress changed.
  kind: 'started' | 'updated' // Distinguishes the initial start from later progress updates.
  progress: ExpeditionProgress // Derived progress summary at the time of this change.
}

// Event emitted every time a checkpoint is reached, including repeat visits.
export type CheckpointReached = {
  moduleId: string // ID of the module that owns the checkpoint.
  checkpointId: string // ID of the checkpoint that was reached.
  isFirstTime: boolean // False when the checkpoint was already saved.
}
