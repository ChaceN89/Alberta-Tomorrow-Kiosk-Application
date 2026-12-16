/**
  File: entries.ts | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Configure each wildlife journal entry's media and required progress steps.

  Usage:
  - Registered by the wildlife module definition; entry copy stays in locales.

  Notes:
  - Entries without required steps keep the standard single-checkpoint behavior.
 */

// Application code
import type { JournalEntryDefinition } from '@/modules/types'
import {
  foxFamilyImageCheckpoint,
  foxAudioListeningCheckpoint,
  foxDenFlashlightOpenedCheckpoint,
  foxFieldListCheckpoint,
  foxFieldMessageCheckpoint,
  foxesOfAlbertaCheckpoints,
  foxesVideoFinishedCheckpoint,
  foxesQuizCompletedCheckpoint,
} from './checkpoints'
import {
  foxAudioListeningSteps,
  foxNarrationFinishedStep,
  foxRedFoxSoundStartedStep,
  foxSongFinishedStep,
  foxSongStartedStep,
} from './steps'
import {
  foxNarrationAsset,
  foxSongAsset,
  redFoxSoundAsset,
} from '../data/audio'
import { foxesOfAlbertaVideo } from '../data/videos'
import { foxDenFlashlightImage, foxFamilyImage } from '../data/images'
import { foxFieldList, foxFieldMessage } from '../data/messages'
import { foxesOfAlbertaQuizQuestions } from '../data/quiz'

export const foxesJournalEntries = {
  // One main audio checkpoint completes after all four listening steps are recorded.
  [foxAudioListeningCheckpoint]: {
    media: [
      {
        ...foxSongAsset,
        journalSteps: {
          onStart: foxSongStartedStep,
          onEnd: foxSongFinishedStep,
        },
      },
      {
        ...foxNarrationAsset,
        journalSteps: { onEnd: foxNarrationFinishedStep },
      },
      {
        ...redFoxSoundAsset,
        journalSteps: { onStart: foxRedFoxSoundStartedStep },
      },
    ],
    requiredSteps: foxAudioListeningSteps,
  },
  // Completes when the learner plays the foxes video to the end.
  [foxesVideoFinishedCheckpoint]: {
    media: [foxesOfAlbertaVideo],
  },
  // Completes when the field message is opened.
  [foxFieldMessageCheckpoint]: {
    media: [foxFieldMessage],
  },
  // Completes when the checklist message is opened; its illustrations stay inside the message.
  [foxFieldListCheckpoint]: {
    media: [foxFieldList],
  },
  // Completes when the fox-family image is opened; its hotspots add optional details.
  [foxFamilyImageCheckpoint]: {
    media: [foxFamilyImage],
  },
  // Unlocks when the flashlight search opens and completes after every required area is found.
  [foxDenFlashlightOpenedCheckpoint]: {
    media: [foxDenFlashlightImage],
    requiredDiscoveries: foxDenFlashlightImage.hotspots.flatMap((hotspot) =>
      hotspot.journalDiscoveryId ? [hotspot.journalDiscoveryId] : [],
    ),
    tool: {
      type: 'flashlightImageFinder',
      instructions: 'activity.flashlight.instructions',
      targetLabels: {
        'fox-den-flashlight-den': 'activity.flashlight.targets.den',
        'fox-den-flashlight-food-chamber':
          'activity.flashlight.targets.foodChamber',
        'fox-den-flashlight-entrance-1':
          'activity.flashlight.targets.entrance1',
        'fox-den-flashlight-entrance-2':
          'activity.flashlight.targets.entrance2',
      },
    },
  },
  // Unlocks when the quiz starts and completes only after a perfect score.
  [foxesQuizCompletedCheckpoint]: {
    media: [],
    requiredSteps: foxesOfAlbertaQuizQuestions.map(({ id }) => id),
    stepProgressType: 'quiz',
  },
} satisfies Record<
  (typeof foxesOfAlbertaCheckpoints)[number],
  JournalEntryDefinition
>
