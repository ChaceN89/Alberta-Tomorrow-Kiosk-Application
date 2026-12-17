/**
  File: MapSettingsRepository.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the persistence boundary for saved map settings.

  Usage:
  - Implement this interface for browser storage now, or an account-backed adapter later.

  Notes:
  - All methods are asynchronous so every store shares one contract.
 */

// Application code
import type { MapSettingsData } from '../types'

export type MapSettingsLoadResult = {
  settings: MapSettingsData
  isAvailable: boolean
}

export interface MapSettingsRepository {
  load: () => Promise<MapSettingsLoadResult>
  save: (settings: MapSettingsData) => Promise<boolean>
  clear: () => Promise<boolean>
}
