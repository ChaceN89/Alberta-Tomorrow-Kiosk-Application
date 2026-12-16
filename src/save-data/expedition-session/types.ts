/**
  File: types.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the saved session: which expedition is active and where each one was last visited.

  Usage:
  - The session provider, repository, and Continue popup share these types.

  Notes:
  - A session is separate from checkpoints; it only remembers where the learner left off.
  - The suggested objective is derived from progress and is never saved here.
 */

// Application code
import type { ModuleDestination } from '@/modules/destination'

// The last meaningful place a learner visited inside one expedition.
export type SessionDestination = {
  destination: ModuleDestination
  updatedAt: string // ISO 8601 timestamp of the visit.
}

export type ExpeditionSession = {
  activeModuleId: string | null // The expedition the learner most recently worked in.
  destinations: Record<string, SessionDestination> // Last destination per module id.
}

export const emptyExpeditionSession: ExpeditionSession = {
  activeModuleId: null,
  destinations: {},
}
