/**
  File: objects.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the testing module's 3D objects: an oversized oil barrel standing in for an oil well.

  Usage:
  - Used by the Lundbreck study area.

  Notes:
  - The barrel is scaled up to read as a landmark. The hotspot at the same spot opens it closer.
 */

// Application code
import type { MapObjectDefinition } from '@/mapping/objects/types'
import { oilBarrelModelAsset } from './models'

const { src, mtlUrl, textureUrls } = oilBarrelModelAsset.content

export const testingOilBarrelCoordinates: [number, number] = [-114.209, 49.565]

export const testingObjects = [
  {
    id: 'oil-barrel',
    coordinates: testingOilBarrelCoordinates,
    model: { src, mtlUrl, textureUrls },
    heightMeters: 1500,
    headingDegrees: 20,
  },
] as const satisfies readonly MapObjectDefinition[]
