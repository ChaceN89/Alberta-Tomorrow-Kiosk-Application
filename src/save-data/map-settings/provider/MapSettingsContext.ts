/**
  File: MapSettingsContext.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Define the saved map settings value shared through React context.

  Usage:
  - Provided by MapSettingsProvider; read with useMapSettings.

  Notes:
  - Reads return the saved choices only while saving is on; otherwise they hold this visit's choices.
 */

// React
import { createContext } from 'react'

// Application code
import type {
  SavedAreaSettings,
  SavedGlobalMapSettings,
  SavedLayerState,
} from '../types'

export type MapSettingsContextValue = {
  isSavingEnabled: boolean
  isStorageAvailable: boolean
  setSavingEnabled: (isEnabled: boolean) => void
  global: SavedGlobalMapSettings
  updateGlobal: (patch: SavedGlobalMapSettings) => void
  resetGlobal: () => void
  getArea: (mapKey: string, areaId: string) => SavedAreaSettings
  updateArea: (
    mapKey: string,
    areaId: string,
    patch: Omit<SavedAreaSettings, 'layers'>,
  ) => void
  updateLayer: (
    mapKey: string,
    areaId: string,
    layerId: string,
    patch: SavedLayerState,
  ) => void
  resetArea: (mapKey: string, areaId: string) => void
  resetAll: () => Promise<boolean> // Forgets every saved choice, including the on/off switch.
}

export const MapSettingsContext = createContext<MapSettingsContextValue | null>(
  null,
)
