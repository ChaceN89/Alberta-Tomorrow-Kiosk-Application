/**
  File: images.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Provide the testing module's sample images and localized viewer content keys.

  Usage:
  - The developer page and the testing module's journal entries open these in the shared media viewer.

  Notes:
  - Image files live in src/assets/devAssets/images; copy lives in module.testing.json under media.
 */

// Application code
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'
import {
  denDenCheckpoint,
  denEntranceOneCheckpoint,
  denEntranceTwoCheckpoint,
  denFoodChamberCheckpoint,
  foxFamilyCubOneCheckpoint,
  foxFamilyCubTwoCheckpoint,
} from '../journal/checkpoints'

// Assets
import foxFamilyImageSrc from '@/assets/devAssets/images/fox-family.png'
import foxDenImageSrc from '@/assets/devAssets/images/fox-den.png'
import foxTracksImageSrc from '@/assets/devAssets/images/fox-tracks.png'
import foxFieldNoteImageSrc from '@/assets/devAssets/images/field-note.svg'
import narrationCoverSrc from '@/assets/devAssets/images/cover-narration.jpg'
import redFoxCoverSrc from '@/assets/devAssets/images/cover-red-fox.png'
import songCoverSrc from '@/assets/devAssets/images/cover-song.jpg'

// Image of four young foxes resting together; used for image viewer and hotspot examples.
export const foxFamilyImage = defineImageMediaAsset({
  type: 'image',
  src: foxFamilyImageSrc,
  viewer: {
    title: 'media.foxFamily.title',
    description: 'media.foxFamily.description',
    alt: 'media.foxFamily.alt',
  },
  hotspots: [
    {
      id: 'fox-family-cub-one',
      checkpointId: foxFamilyCubOneCheckpoint,
      description: 'media.foxFamily.hotspots.first',
      position: { x: 0.162, y: 0.193 },
    },
    {
      id: 'fox-family-cub-two',
      checkpointId: foxFamilyCubTwoCheckpoint,
      description: 'media.foxFamily.hotspots.second',
      position: { x: 0.696, y: 0.214 },
    },
  ],
})

// Two fox paw prints shown with the field checklist.
export const foxTracksImage = defineImageMediaAsset({
  type: 'image',
  src: foxTracksImageSrc,
  alt: 'media.foxList.tracksImageAlt',
})

// Den diagram included as an illustration in the field checklist message.
export const foxDenImage = defineImageMediaAsset({
  type: 'image',
  src: foxDenImageSrc,
  alt: 'media.foxList.denImageAlt',
})

// Den diagram prepared for the flashlight finder, with four hidden hotspots.
export const foxDenFlashlightImage = defineImageMediaAsset({
  type: 'image',
  src: foxDenImage.src,
  viewer: {
    title: 'media.foxDenFlashlight.title',
    description: 'media.foxDenFlashlight.description',
    alt: 'media.foxDenFlashlight.alt',
  },
  hotspots: [
    {
      id: 'fox-den-flashlight-den',
      checkpointId: denDenCheckpoint,
      description: 'media.foxDenFlashlight.hotspots.den',
      position: { x: 0.897, y: 0.46 },
    },
    {
      id: 'fox-den-flashlight-food-chamber',
      checkpointId: denFoodChamberCheckpoint,
      description: 'media.foxDenFlashlight.hotspots.foodChamber',
      position: { x: 0.317, y: 0.58 },
    },
    {
      id: 'fox-den-flashlight-entrance-1',
      checkpointId: denEntranceOneCheckpoint,
      description: 'media.foxDenFlashlight.hotspots.entrance1',
      position: { x: 0.193, y: 0.254 },
    },
    {
      id: 'fox-den-flashlight-entrance-2',
      checkpointId: denEntranceTwoCheckpoint,
      description: 'media.foxDenFlashlight.hotspots.entrance2',
      position: { x: 0.651, y: 0.266 },
    },
  ],
})

// Lined field-note paper used as the message and checklist thumbnail.
export const foxFieldNoteImage = defineImageMediaAsset({
  type: 'image',
  src: foxFieldNoteImageSrc,
})

// Cover image for the narration sample track.
export const narrationCoverImage = defineImageMediaAsset({
  type: 'image',
  src: narrationCoverSrc,
  alt: '',
})

// Cover image for the red fox sound sample track.
export const redFoxCoverImage = defineImageMediaAsset({
  type: 'image',
  src: redFoxCoverSrc,
  alt: '',
})

// Cover image for the song sample track.
export const songCoverImage = defineImageMediaAsset({
  type: 'image',
  src: songCoverSrc,
  alt: '',
})
