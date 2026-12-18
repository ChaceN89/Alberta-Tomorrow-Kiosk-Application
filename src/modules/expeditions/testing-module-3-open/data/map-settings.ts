/**
  File: map-settings.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Define the open-flow module's map base entry.

  Usage:
  - Registered by the module map definition.

  Notes:
  - The base entry represents the Alberta-wide starting location.
 */
import type { ModuleMapSettings } from '@/modules/types'

export const openMapSettings = {
  baseMapEntry: {
    coordinates: [-113.8, 52.4],
  },
} as const satisfies ModuleMapSettings
