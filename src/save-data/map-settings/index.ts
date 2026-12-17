/**
  File: index.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Expose the saved map settings provider, hook, and types.

  Usage:
  - Import the provider and hook through this feature entry point.

  Notes:
  - Storage details stay behind the repository interface.
 */
export { MapSettingsProvider } from './provider/MapSettingsProvider'
export { useMapSettings } from './provider/useMapSettings'
export type {
  SavedAreaSettings,
  SavedGlobalMapSettings,
  SavedLayerState,
} from './types'
