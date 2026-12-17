/**
  File: map-settings.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Configure where the ordered testing module appears on the base map: the prairie study area.

  Usage:
  - Registered by the ordered testing module definition.

  Notes:
  - The map has no requirements, so it is open from the start.
  - How the map opens, its bounds, and its plane live in study-areas.ts.
 */

// Application code
import type { ModuleMapSettings } from '@/modules/types'
import { orderedPrairieCenter } from './study-areas'

export const orderedMapSettings: ModuleMapSettings = {
  baseMapEntry: { coordinates: orderedPrairieCenter },
}
