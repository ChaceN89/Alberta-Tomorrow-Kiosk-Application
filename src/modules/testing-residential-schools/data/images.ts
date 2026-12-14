/**
  File: images.ts | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Define reusable residential-schools image assets and viewer copy.

  Usage:
  - Imported by module POIs, settings, and journal entries.

  Notes:
  - Viewer copy uses keys from the residentialSchool translation namespace.
 */
import type { ImageMediaAssetDefinition } from '@/modules/types'
import lesserSlaveLakeAudioCoverSrc from '../assets/lesser-slave-lake-audio-cover.jpg'
import stMarysLandscapeSrc from '../assets/st-marys-landscape.jpg'
import lesserSlaveLakeLandscapeSrc from '../assets/lesser-slave-lake.jpg'
import stAlbertSchoolPhotoSrc from '../assets/st-albert-school-photo.png'
import stAlbertRiverValleySrc from '../assets/st-albert-river-valley.jpg'
import bloodSchoolChildrenPhotoSrc from '../assets/blood-school-children.png'

// Illustrative foothills landscape used for the St. Mary's location, not a school photo.
export const bloodSchoolLandscape = {
  type: 'image',
  src: stMarysLandscapeSrc,
} as const satisfies ImageMediaAssetDefinition

// Supplied black-and-white photo; its date, location, and school connection are unverified.
export const bloodSchoolChildrenPhoto = {
  type: 'image',
  src: bloodSchoolChildrenPhotoSrc,
  viewer: {
    title: 'activity.media.bloodPhoto.title',
    description: 'activity.media.bloodPhoto.description',
    alt: 'activity.media.bloodPhoto.alt',
  },
} as const satisfies ImageMediaAssetDefinition

// Illustrative river-valley landscape used for the St. Albert location, not a school photo.
export const stAlbertRiverValley = {
  type: 'image',
  src: stAlbertRiverValleySrc,
} as const satisfies ImageMediaAssetDefinition

// Supplied building photo for the fictional sample message; historical details are unverified.
export const stAlbertSchoolPhoto = {
  type: 'image',
  src: stAlbertSchoolPhotoSrc,
  alt: 'activity.media.stAlbertMessage.imageAlt',
} as const satisfies ImageMediaAssetDefinition

// Illustrative lakeshore landscape used for the Lesser Slave Lake location, not a school photo.
export const lesserSlaveLakeLandscape = {
  type: 'image',
  src: lesserSlaveLakeLandscapeSrc,
} as const satisfies ImageMediaAssetDefinition

// Cover image for the Lesser Slave Lake ambient audio track.
export const lesserSlaveLakeAudioCover = {
  type: 'image',
  src: lesserSlaveLakeAudioCoverSrc,
  alt: 'journal.entries.residential-schools-lesser-slave-lake-audio-finished.imageAlt',
} satisfies ImageMediaAssetDefinition
