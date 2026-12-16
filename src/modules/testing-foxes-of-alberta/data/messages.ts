/**
  File: messages.ts | Author: Chace Nielson
  Date Created: Oct 29, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Identify localized reading content used by the Alberta foxes expedition.

  Usage:
  - ViewerExamples resolves these content keys and opens them with the shared viewer.

  Notes:
  - The message wording is stored in both module locale files.
  - A message can carry small doodle images, drawn side by side at the bottom of its note.
 */

// Application code
import type { MessageMediaAssetDefinition } from '@/modules/types'
import { foxDenImage, foxFieldNoteImage, foxTracksImage } from './images'

// Localized field note about young fox kits exploring their home.
export const foxFieldMessage = {
  type: 'message',
  content: {
    title: 'viewer.message.title',
    subtitle: 'viewer.message.subtitle',
    message: 'viewer.message.body',
  },
  thumbnail: foxFieldNoteImage.src,
} as const satisfies MessageMediaAssetDefinition

// Localized checklist of fox signs, with den and track illustrations.
export const foxFieldList = {
  type: 'message',
  content: {
    title: 'viewer.list.title',
    subtitle: 'viewer.list.subtitle',
    message: 'viewer.list.body',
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
