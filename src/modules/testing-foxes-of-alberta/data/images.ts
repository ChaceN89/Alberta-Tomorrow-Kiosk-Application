/**
  File: images.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Provide the fox family image asset and localized viewer content keys.

  Usage:
  - ViewerExamples opens this image in the shared media viewer.

  Notes:
  - The image itself is stored in the module's assets folder.
 */
import type { ImageMediaAssetDefinition } from '@/modules/types'
import foxFamilyImageSrc from '../assets/fox-family.png'
import foxDenImageSrc from '../assets/fox-den.png'
import foxTracksImageSrc from '../assets/fox-tracks.png'
import foxFieldNoteImageSrc from '../assets/field-note.svg'
import narrationCoverSrc from '../assets/cover-narration.jpg'
import redFoxCoverSrc from '../assets/cover-red-fox.png'
import songCoverSrc from '../assets/cover-song.jpg'

// Shared image of four young foxes resting together; also used in the module cover and journal.
export const foxFamilyImage = {
  type: 'image',
  src: foxFamilyImageSrc,
  viewer: {
    title: 'viewer.image.title',
    description: 'viewer.image.description',
    alt: 'viewer.image.alt',
  },
} as const satisfies ImageMediaAssetDefinition

// Diagram of a fox den used to illustrate the field checklist.
export const foxDenImage = {
  type: 'image',
  src: foxDenImageSrc,
  alt: 'viewer.list.denImageAlt',
} as const satisfies ImageMediaAssetDefinition

// Two fox paw prints shown with the field checklist.
export const foxTracksImage = {
  type: 'image',
  src: foxTracksImageSrc,
  alt: 'viewer.list.tracksImageAlt',
} as const satisfies ImageMediaAssetDefinition

// Lined field-note paper used as the message and checklist thumbnail.
export const foxFieldNoteImage = {
  type: 'image',
  src: foxFieldNoteImageSrc,
} satisfies ImageMediaAssetDefinition

// Cover image for the fox expedition narration track.
export const narrationCoverImage = {
  type: 'image',
  src: narrationCoverSrc,
  alt: '',
} satisfies ImageMediaAssetDefinition

// Cover image for the red fox sound recording.
export const redFoxCoverImage = {
  type: 'image',
  src: redFoxCoverSrc,
  alt: '',
} satisfies ImageMediaAssetDefinition

// Cover image for the fox expedition song.
export const songCoverImage = {
  type: 'image',
  src: songCoverSrc,
  alt: '',
} satisfies ImageMediaAssetDefinition
