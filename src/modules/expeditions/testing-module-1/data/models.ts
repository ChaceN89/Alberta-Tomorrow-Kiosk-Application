/**
  File: models.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the testing module's oil barrel model and preview assets.

  Usage:
  - The developer page and the testing module's journal entries open the model in the media viewer.

  Notes:
  - Texture URL keys match filenames referenced by the MTL file.
 */

// Application code
import type { ModelMediaAssetDefinition } from '@/modules/types'
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

// Assets
import oilBarrelModelUrl from '@/assets/devAssets/models/oil-barrel/OilBarrel.obj?url'
import oilBarrelMaterialUrl from '@/assets/devAssets/models/oil-barrel/OilBarrel.mtl?url'
import oilBarrelTextureUrl from '@/assets/devAssets/models/oil-barrel/Oil.png'
import oilBarrelPreviewUrl from '@/assets/devAssets/models/oil-barrel/OilBarrelPreview.png'

// Oil barrel texture displayed as a standalone image preview.
export const oilBarrelTexturePreview = defineImageMediaAsset({
  type: 'image',
  src: oilBarrelTextureUrl,
})

// Preview image for the interactive oil barrel.
export const oilBarrelPreview = defineImageMediaAsset({
  type: 'image',
  src: oilBarrelPreviewUrl,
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
    title: 'media.oilBarrel.title',
    description: 'media.oilBarrel.description',
    hotspots: [
      {
        id: 'oil-barrel-upper',
        description: 'media.oilBarrel.hotspots.upper',
        position: { x: 0.08, y: 1.385, z: -0.465 },
      },
      {
        id: 'oil-barrel-lower',
        description: 'media.oilBarrel.hotspots.lower',
        position: { x: -0.208, y: -1.215, z: 0.95 },
      },
    ],
  },
  thumbnail: oilBarrelTexturePreview.src,
} as const satisfies ModelMediaAssetDefinition
