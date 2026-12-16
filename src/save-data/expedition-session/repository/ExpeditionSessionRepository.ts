/**
  File: ExpeditionSessionRepository.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the persistence boundary for the saved expedition session.

  Usage:
  - Implement this interface for the current browser store or a future account-backed adapter.

  Notes:
  - All methods are asynchronous so browser and account-backed stores share one contract.
 */

// Application code
import type { ExpeditionSession } from '../types'

// Result of loading the session, including availability status.
export type ExpeditionSessionLoadResult = {
  session: ExpeditionSession
  isAvailable: boolean
}

export interface ExpeditionSessionRepository {
  load: () => Promise<ExpeditionSessionLoadResult>
  save: (session: ExpeditionSession) => Promise<boolean>
  clear: () => Promise<boolean>
}
