/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Configure journal media for every Frank Slide checkpoint.

  Usage:
  - Registered by the Frank Slide module definition; entry copy stays in locales.

  Notes:
  - The supplied historical images are attached to the POI discovery entry.
 */
import type { JournalEntryDefinition } from '@/modules/types'
import {
  frankSlideCheckpoints,
  frankSlideCrowsnestPassPoiOpenedCheckpoint,
  frankSlideLundbreckFallsPoiOpenedCheckpoint,
  frankSlideDateQuizCheckpoint,
  frankSlideEventQuizCheckpoint,
  frankSlideLocationQuizCheckpoint,
  frankSlideMountainPhotoViewedCheckpoint,
  frankSlideMountainQuizCheckpoint,
  frankSlidePoiSelectedCheckpoint,
  frankSlideQuizCompletedCheckpoint,
  frankSlideStreetPhotoViewedCheckpoint,
  frankSlideTurtleMountainPoiOpenedCheckpoint,
  frankSlideTurtleMountainRockslidePhotoViewedCheckpoint,
} from './checkpoints'
import {
  crowsnestPass,
  frankSlideMountainArchive,
  frankSlideStreetArchive,
  lundbreckFalls,
  turtleMountainRockslide,
} from '../data/images'

export const frankSlideJournalEntries = {
  [frankSlideCrowsnestPassPoiOpenedCheckpoint]: {
    media: [crowsnestPass],
  },
  [frankSlideLundbreckFallsPoiOpenedCheckpoint]: {
    media: [lundbreckFalls],
  },
  [frankSlidePoiSelectedCheckpoint]: {
    media: [frankSlideMountainArchive, frankSlideStreetArchive],
  },
  [frankSlideTurtleMountainPoiOpenedCheckpoint]: { media: [] },
  [frankSlideTurtleMountainRockslidePhotoViewedCheckpoint]: {
    media: [turtleMountainRockslide],
  },
  [frankSlideMountainPhotoViewedCheckpoint]: {
    media: [frankSlideMountainArchive],
  },
  [frankSlideStreetPhotoViewedCheckpoint]: {
    media: [frankSlideStreetArchive],
  },
  [frankSlideEventQuizCheckpoint]: { media: [] },
  [frankSlideMountainQuizCheckpoint]: { media: [] },
  [frankSlideDateQuizCheckpoint]: { media: [] },
  [frankSlideLocationQuizCheckpoint]: { media: [] },
  [frankSlideQuizCompletedCheckpoint]: { media: [] },
} satisfies Record<
  (typeof frankSlideCheckpoints)[number],
  JournalEntryDefinition
>
