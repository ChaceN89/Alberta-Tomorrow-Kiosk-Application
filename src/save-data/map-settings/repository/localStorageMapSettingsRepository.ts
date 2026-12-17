/**
  File: localStorageMapSettingsRepository.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Implement the map settings repository with browser localStorage.

  Usage:
  - The map settings provider uses this adapter by default.

  Notes:
  - Stored data is cleaned on load, so missing or unknown settings never cause errors.
  - The version only changes if the stored shape changes in a way cleaning cannot handle.
 */

// Application code
import { cleanMapSettings, createDefaultMapSettings } from '../mapSettingsData'
import type { MapSettingsData } from '../types'
import type {
  MapSettingsLoadResult,
  MapSettingsRepository,
} from './MapSettingsRepository'

const STORAGE_KEY = 'alberta-tomorrow:map-settings'
const STORAGE_VERSION = 1

function loadMapSettings(): MapSettingsLoadResult {
  let raw: string | null
  try {
    raw = window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return { settings: createDefaultMapSettings(), isAvailable: false }
  }

  try {
    const settings = raw
      ? cleanMapSettings(JSON.parse(raw))
      : createDefaultMapSettings()
    return { settings, isAvailable: true }
  } catch {
    // Unreadable data starts fresh.
    return { settings: createDefaultMapSettings(), isAvailable: true }
  }
}

function saveMapSettings(settings: MapSettingsData): boolean {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: STORAGE_VERSION, ...settings }),
    )
    return true
  } catch {
    return false
  }
}

function clearMapSettings(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export const localStorageMapSettingsRepository: MapSettingsRepository = {
  load: async () => loadMapSettings(),
  save: async (settings) => saveMapSettings(settings),
  clear: async () => clearMapSettings(),
}
