/**
  File: useMapSettings.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Read and change saved map settings from any component under the provider.

  Usage:
  - Call useMapSettings in the map, the layers panel, and the profile page.

  Notes:
  - Throws if used outside MapSettingsProvider.
 */

// React
import { useContext } from 'react'

// Application code
import { MapSettingsContext } from './MapSettingsContext'

export function useMapSettings() {
  const context = useContext(MapSettingsContext)
  if (!context) {
    throw new Error('useMapSettings must be used inside MapSettingsProvider.')
  }
  return context
}
