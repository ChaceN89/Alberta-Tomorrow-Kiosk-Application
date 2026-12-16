/**
  File: images.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Provide the wildlife module's images and localized viewer content keys.

  Usage:
  - ViewerExamples opens this image in the shared media viewer.

  Notes:
  - The image itself is stored in the module's assets folder.
 */

// Application code
import { defineImageMediaAsset } from '@/modules/defineImageMediaAsset'

// Assets
import foxFamilyImageSrc from '../assets/fox-family.png'
import foxDenImageSrc from '../assets/fox-den.png'
import foxTracksImageSrc from '../assets/fox-tracks.png'
import foxFieldNoteImageSrc from '../assets/field-note.svg'
import narrationCoverSrc from '../assets/cover-narration.jpg'
import redFoxCoverSrc from '../assets/cover-red-fox.png'
import songCoverSrc from '../assets/cover-song.jpg'

// Shared image of four young foxes resting together; also used in the module cover and journal.
export const foxFamilyImage = defineImageMediaAsset({
  type: 'image',
  src: foxFamilyImageSrc,
  viewer: {
    title: 'viewer.image.title',
    description: 'viewer.image.description',
    alt: 'viewer.image.alt',
  },
  hotspots: [
    {
      id: 'fox-family-cub-one',
      journalDiscoveryId: 'fox-family-cub-one',
      description: 'viewer.image.hotspots.first',
      position: { x: 0.162, y: 0.193 },
    },
    {
      id: 'fox-family-cub-two',
      journalDiscoveryId: 'fox-family-cub-two',
      description: 'viewer.image.hotspots.second',
      position: { x: 0.696, y: 0.214 },
    },
  ],
})

// Two fox paw prints shown with the field checklist.
export const foxTracksImage = defineImageMediaAsset({
  type: 'image',
  src: foxTracksImageSrc,
  alt: 'viewer.list.tracksImageAlt',
})

// Den diagram included as an illustration in the field checklist message.
export const foxDenImage = defineImageMediaAsset({
  type: 'image',
  src: foxDenImageSrc,
  alt: 'viewer.list.denImageAlt',
})

export const foxDenFlashlightImage = defineImageMediaAsset({
  type: 'image',
  src: foxDenImage.src,
  viewer: {
    title: 'viewer.flashlight.title',
    description: 'viewer.flashlight.description',
    alt: 'viewer.flashlight.alt',
  },
  hotspots: [
    {
      id: 'fox-den-flashlight-den',
      journalDiscoveryId: 'fox-den-flashlight-den',
      description: 'viewer.list.hotspots.den',
      position: { x: 0.897, y: 0.46 },
    },
    {
      id: 'fox-den-flashlight-food-chamber',
      journalDiscoveryId: 'fox-den-flashlight-food-chamber',
      description: 'viewer.list.hotspots.foodChamber',
      position: { x: 0.317, y: 0.58 },
    },
    {
      id: 'fox-den-flashlight-entrance-1',
      journalDiscoveryId: 'fox-den-flashlight-entrance-1',
      description: 'viewer.list.hotspots.entrance1',
      position: { x: 0.193, y: 0.254 },
    },
    {
      id: 'fox-den-flashlight-entrance-2',
      journalDiscoveryId: 'fox-den-flashlight-entrance-2',
      description: 'viewer.list.hotspots.entrance2',
      position: { x: 0.651, y: 0.266 },
    },
  ],
})

// Lined field-note paper used as the message and checklist thumbnail.
export const foxFieldNoteImage = defineImageMediaAsset({
  type: 'image',
  src: foxFieldNoteImageSrc,
})

// Cover image for the fox expedition narration track.
export const narrationCoverImage = defineImageMediaAsset({
  type: 'image',
  src: narrationCoverSrc,
  alt: '',
})

// Cover image for the red fox sound recording.
export const redFoxCoverImage = defineImageMediaAsset({
  type: 'image',
  src: redFoxCoverSrc,
  alt: '',
})

// Cover image for the fox expedition song.
export const songCoverImage = defineImageMediaAsset({
  type: 'image',
  src: songCoverSrc,
  alt: '',
})
