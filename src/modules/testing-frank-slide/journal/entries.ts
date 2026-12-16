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

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import {
  frankSlideCheckpoints,
  frankSlideCrowsnestPassPoiOpenedCheckpoint,
  frankSlideLundbreckFallsPoiOpenedCheckpoint,
  frankSlideMountainPhotoViewedCheckpoint,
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
import { frankSlideQuizQuestions } from '../data/quiz'

export const frankSlideJournalEntries = {
  // Completes when the learner opens Crowsnest Pass information from the map.
  [frankSlideCrowsnestPassPoiOpenedCheckpoint]: {
    media: [crowsnestPass],
  },
  // Completes when the Lundbreck Falls map information is opened.
  [frankSlideLundbreckFallsPoiOpenedCheckpoint]: {
    media: [lundbreckFalls],
  },
  // Completes when Frank Slide is selected; both archive photos attach to this entry.
  [frankSlidePoiSelectedCheckpoint]: {
    media: [frankSlideMountainArchive, frankSlideStreetArchive],
  },
  // Completes when the Turtle Mountain map information is opened.
  [frankSlideTurtleMountainPoiOpenedCheckpoint]: { media: [] },
  // Completes when the rockslide photo interaction is selected in Turtle Mountain information.
  [frankSlideTurtleMountainRockslidePhotoViewedCheckpoint]: {
    media: [turtleMountainRockslide],
  },
  // Completes when the mountain archive photo is selected.
  [frankSlideMountainPhotoViewedCheckpoint]: {
    media: [frankSlideMountainArchive],
  },
  // Completes when the street archive photo is selected.
  [frankSlideStreetPhotoViewedCheckpoint]: {
    media: [frankSlideStreetArchive],
  },
  // Unlocks when the quiz starts and completes only after a perfect score.
  [frankSlideQuizCompletedCheckpoint]: {
    media: [],
    requiredSteps: frankSlideQuizQuestions.map(({ id }) => id),
    stepProgressType: 'quiz',
  },
} satisfies Record<
  (typeof frankSlideCheckpoints)[number],
  JournalEntryDefinition
>
