/**
  File: images.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define reusable image assets and viewer copy for the Frank Slide module.

  Usage:
  - Imported by POIs, module settings, preload logic, and journal entries.

  Notes:
  - Archival image files are shared map assets; their content metadata is module-owned.
 */
import type { ImageMediaAssetDefinition } from '@/modules/types'
import frankSlideMountainArchiveSrc from '@/mapping/assets/frank-slide/frank-slide-mountain-archive.png'
import frankSlideStreetArchiveSrc from '@/mapping/assets/frank-slide/frank-slide-street-archive.png'
import turtleMountainRockslideSrc from '../assets/turtle-mountain-rockslide.png'
import lundbreckFallsSrc from '../assets/lundbreck-falls.png'
import crowsnestPassSrc from '../assets/crowsnest-pass.png'

// Historical photo of Turtle Mountain and nearby buildings; source and date are unverified.
export const frankSlideMountainArchive = {
  type: 'image',
  src: frankSlideMountainArchiveSrc,
  viewer: {
    title: 'poi.images.mountainTitle',
    description: 'poi.images.mountainDescription',
    alt: 'poi.images.mountainAlt',
  },
} as const satisfies ImageMediaAssetDefinition

// Historical street photo below Turtle Mountain; source and date are unverified.
export const frankSlideStreetArchive = {
  type: 'image',
  src: frankSlideStreetArchiveSrc,
  viewer: {
    title: 'poi.images.streetTitle',
    description: 'poi.images.streetDescription',
    alt: 'poi.images.streetAlt',
  },
} as const satisfies ImageMediaAssetDefinition

// Present-day view of Turtle Mountain's rockslide debris field.
export const turtleMountainRockslide = {
  type: 'image',
  src: turtleMountainRockslideSrc,
  viewer: {
    title: 'poi.turtleMountain.image.title',
    description: 'poi.turtleMountain.image.description',
    alt: 'poi.turtleMountain.image.alt',
  },
} as const satisfies ImageMediaAssetDefinition

// Photo of Lundbreck Falls on the Crowsnest River.
export const lundbreckFalls = {
  type: 'image',
  src: lundbreckFallsSrc,
  viewer: {
    title: 'poi.lundbreckFalls.title',
    description: 'poi.lundbreckFalls.description',
    alt: 'poi.lundbreckFalls.imageAlt',
  },
} as const satisfies ImageMediaAssetDefinition

// Landscape photo of Crowsnest Pass.
export const crowsnestPass = {
  type: 'image',
  src: crowsnestPassSrc,
  viewer: {
    title: 'poi.crowsnestPass.title',
    description: 'poi.crowsnestPass.description',
    alt: 'poi.crowsnestPass.imageAlt',
  },
} as const satisfies ImageMediaAssetDefinition
