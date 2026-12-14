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
import type {
  ImageMediaAssetDefinition,
  ModelMediaAssetDefinition,
} from '@/modules/types'
import oilBarrelModelUrl from '../assets/oil-barrel/OilBarrel.obj?url'
import oilBarrelMaterialUrl from '../assets/oil-barrel/OilBarrel.mtl?url'
import oilBarrelTextureUrl from '../assets/oil-barrel/Oil.png'
import oilBarrelActivityPreviewUrl from '../assets/oil-barrel/OilBarrelPreview.png'

// Oil barrel texture displayed as a standalone image preview.
export const oilBarrelTexturePreview = {
  type: 'image',
  src: oilBarrelTextureUrl,
} satisfies ImageMediaAssetDefinition

// Preview image for the interactive oil barrel in the geology activity.
export const oilBarrelActivityPreview = {
  type: 'image',
  src: oilBarrelActivityPreviewUrl,
} satisfies ImageMediaAssetDefinition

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
  },
  thumbnail: oilBarrelTexturePreview.src,
} as const satisfies ModelMediaAssetDefinition
