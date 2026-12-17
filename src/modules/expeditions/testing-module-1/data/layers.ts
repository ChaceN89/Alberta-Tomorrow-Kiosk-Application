/**
  File: layers.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List the testing module's map layers: a sample line layer around the falls.

  Usage:
  - Used by the Lundbreck study area.

  Notes:
  - The trails are invented sample lines for testing, not real trails.
  - Copy lives in module.testing.json under layers.
 */

// Application code
import type { MapLayerDefinition } from '@/mapping/layers/types'
import {
  sampleLayerInspectedCheckpoint,
  sampleLayerShownCheckpoint,
} from '../journal/checkpoints'

// Assets
import sampleTrailsUrl from '@/assets/map-layers/testing/sample-trails.geojson?url'

export const testingLayers = [
  {
    id: 'testing-sample-trails',
    titleKey: 'layers.sampleTrails',
    kind: 'line',
    dataUrl: sampleTrailsUrl,
    color: '#f97316',
    defaultVisible: false,
    checkpoints: {
      onShow: sampleLayerShownCheckpoint,
      onInspect: sampleLayerInspectedCheckpoint,
    },
  },
] as const satisfies readonly MapLayerDefinition[]
