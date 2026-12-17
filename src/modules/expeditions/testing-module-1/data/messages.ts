/**
  File: messages.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Identify localized reading content used by the testing module.

  Usage:
  - The developer page and the testing module's journal entries open these with the shared viewer.

  Notes:
  - Message wording is stored in both module.testing.json locale files.
  - A message can carry small doodle images, drawn side by side at the bottom of its note.
 */

// Application code
import type { MessageMediaAssetDefinition } from '@/modules/types'
import { foxDenImage, foxFieldNoteImage, foxTracksImage } from './images'

// Localized field note about young fox kits exploring their home.
export const foxFieldMessage = {
  type: 'message',
  content: {
    title: 'media.foxMessage.title',
    subtitle: 'media.foxMessage.subtitle',
    message: 'media.foxMessage.body',
  },
  thumbnail: foxFieldNoteImage.src,
} as const satisfies MessageMediaAssetDefinition

// Localized checklist of fox signs, with den and track illustrations.
export const foxFieldList = {
  type: 'message',
  content: {
    title: 'media.foxList.title',
    subtitle: 'media.foxList.subtitle',
    message: 'media.foxList.body',
    images: [
      {
        src: foxTracksImage.src,
        alt: foxTracksImage.alt ?? '',
        invertInDarkMode: true,
      },
      { src: foxDenImage.src, alt: foxDenImage.alt ?? '' },
    ],
  },
  thumbnail: foxFieldNoteImage.src,
} as const satisfies MessageMediaAssetDefinition
