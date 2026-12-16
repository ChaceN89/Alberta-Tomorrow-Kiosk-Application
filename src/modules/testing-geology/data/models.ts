/**
  File: models.ts | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define the geology module's oil barrel model and preview assets.

  Usage:
  - Used by the geology activity and its journal viewer entry.

  Notes:
  - Texture URL keys match filenames referenced by the MTL file.
 */

// Application code
import type { ModelMediaAssetDefinition } from '@/modules/types'
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

// Assets
import oilBarrelModelUrl from '../assets/oil-barrel/OilBarrel.obj?url'

// Application code
import oilBarrelMaterialUrl from '../assets/oil-barrel/OilBarrel.mtl?url'

// Assets
import oilBarrelTextureUrl from '../assets/oil-barrel/Oil.png'
import oilBarrelActivityPreviewUrl from '../assets/oil-barrel/OilBarrelPreview.png'

// Oil barrel texture displayed as a standalone image preview.
export const oilBarrelTexturePreview = defineImageMediaAsset({
  type: 'image',
  src: oilBarrelTextureUrl,
})

// Preview image for the interactive oil barrel in the geology activity.
export const oilBarrelActivityPreview = defineImageMediaAsset({
  type: 'image',
  src: oilBarrelActivityPreviewUrl,
})

// Rotatable oil barrel model, including its material, texture, and viewer copy.
export const oilBarrelModelAsset = {
  type: 'model',
  content: {
    format: 'obj',
    src: oilBarrelModelUrl,
    mtlUrl: oilBarrelMaterialUrl,
    textureUrls: {
      'Oil.png': oilBarrelTexturePreview.src,
    },
    title: 'activity.media.oilBarrelTitle',
    description: 'activity.media.oilBarrelDescription',
    hotspots: [
      {
        id: 'oil-barrel-upper',
        description: 'activity.media.oilBarrelHotspots.upper',
        position: { x: 0.08, y: 1.385, z: -0.465 },
      },
      {
        id: 'oil-barrel-lower',
        description: 'activity.media.oilBarrelHotspots.lower',
        position: { x: -0.208, y: -1.215, z: 0.95 },
      },
    ],
  },
  thumbnail: oilBarrelTexturePreview.src,
} as const satisfies ModelMediaAssetDefinition
