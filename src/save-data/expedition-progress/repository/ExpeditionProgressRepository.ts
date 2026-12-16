/**
  File: ExpeditionProgressRepository.ts | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Nov 5, 2026

  Description:
  - Define the persistence boundary for expedition progress.

  Usage:
  - Implement this interface for the current browser store or a future account-backed adapter.

  Notes:
  - All methods are asynchronous so browser and account-backed stores share one contract.
 */

// Application code
import type { ExpeditionProgressData } from '../types'

// Result of loading expedition progress, including availability status.
export type ExpeditionProgressLoadResult = {
  progress: ExpeditionProgressData
  isAvailable: boolean
}

// Interface defining the contract for an expedition progress repository.
export interface ExpeditionProgressRepository {
  load: () => Promise<ExpeditionProgressLoadResult>
  save: (progress: ExpeditionProgressData) => Promise<boolean>
  clear: () => Promise<boolean>
}
