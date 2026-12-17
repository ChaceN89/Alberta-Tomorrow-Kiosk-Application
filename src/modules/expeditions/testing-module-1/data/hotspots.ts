/**
  File: hotspots.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the testing module's map hotspots, one for each way a hotspot can be found.

  Usage:
  - Used by the Lundbreck study area.

  Notes:
  - Positions are near the real falls in the Crowsnest Pass; names and copy are testing content.
  - Copy lives in module.testing.json under hotspots.
 */

// Application code
import type { MapHotspotDefinition } from '@/mapping/hotspots/types'
import {
  denDenCheckpoint,
  denEntranceOneCheckpoint,
  denEntranceTwoCheckpoint,
  denFoodChamberCheckpoint,
  hotspotByronCreekCheckpoint,
  hotspotFieldNoteCheckpoint,
  hotspotHiddenFallsCheckpoint,
  hotspotOilBarrelCheckpoint,
  hotspotStarCreekCheckpoint,
} from '../journal/checkpoints'
import { foxDenFlashlightImage, foxFamilyImage } from './images'
import { foxFieldMessage } from './messages'
import { oilBarrelModelAsset } from './models'

export const testingHotspots = [
  // A plain tooltip.
  {
    id: 'byron-creek-falls',
    coordinates: [-114.353, 49.545],
    titleKey: 'hotspots.byronCreek.title',
    checkpointId: hotspotByronCreekCheckpoint,
    action: {
      type: 'tooltip',
      descriptionKey: 'hotspots.byronCreek.description',
    },
  },
  // An image; found once every inner hotspot has been seen.
  {
    id: 'star-creek-falls',
    coordinates: [-114.538, 49.626],
    titleKey: 'hotspots.starCreek.title',
    checkpointId: hotspotStarCreekCheckpoint,
    action: { type: 'media', media: foxFamilyImage, foundWhen: 'allInnerSeen' },
  },
  // The flashlight game; found once every target has been found.
  {
    id: 'hidden-falls',
    coordinates: [-114.322, 49.444],
    titleKey: 'hotspots.hiddenFalls.title',
    checkpointId: hotspotHiddenFallsCheckpoint,
    action: {
      type: 'flashlight',
      media: foxDenFlashlightImage,
      instructionsKey: 'den.instructions',
      targetLabels: {
        [denDenCheckpoint]: 'den.targets.den',
        [denFoodChamberCheckpoint]: 'den.targets.foodChamber',
        [denEntranceOneCheckpoint]: 'den.targets.entrance1',
        [denEntranceTwoCheckpoint]: 'den.targets.entrance2',
      },
    },
  },
  // A note that opens as a surprise.
  {
    id: 'field-note',
    coordinates: [-114.3, 49.6],
    titleKey: 'hotspots.fieldNote.title',
    checkpointId: hotspotFieldNoteCheckpoint,
    action: { type: 'media', media: foxFieldMessage, foundWhen: 'opened' },
  },
  // A close look at the oversized barrel standing in for an oil well.
  {
    id: 'oil-barrel',
    coordinates: [-114.209, 49.565],
    titleKey: 'hotspots.oilBarrel.title',
    checkpointId: hotspotOilBarrelCheckpoint,
    action: { type: 'media', media: oilBarrelModelAsset, foundWhen: 'opened' },
  },
] as const satisfies readonly MapHotspotDefinition[]
