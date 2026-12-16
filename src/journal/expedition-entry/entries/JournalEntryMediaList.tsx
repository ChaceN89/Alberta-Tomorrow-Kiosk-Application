/**
  File: JournalEntryMediaList.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render a journal entry's tracks, viewer attachments, or configured tool.

  Usage:
  - Rendered by RecordedJournalEntry for unlocked checkpoints.

  Notes:
  - Media and tool copy use translation keys in the module's namespace.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { VideoIcon } from '@/components/icons/VideoIcon'
import { TrackPlayButton } from '@/module-tools/media-player/components/TrackPlayButton'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import type { MediaHotspotCopy } from '@/module-tools/media-viewer/provider/types'
import type { MediaAssetDefinition } from '@/modules/types'
import type { LearningModule } from '@/modules/types'
import {
  translateMediaHotspots,
  translateMessageViewerContent,
} from '@/modules/utils/translateMediaHotspots'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { FlashlightJournalMedia } from './FlashlightJournalMedia'
import { PaperclipFrame } from '../PaperclipFrame'
import type { JournalEntry } from './types'

type JournalEntryMediaListProps = {
  entry: JournalEntry
  media: readonly MediaAssetDefinition[]
  module: LearningModule
  alignment: 'left' | 'right'
  className?: string
}

export function JournalEntryMediaList({
  entry,
  media,
  module,
  alignment,
  className = '',
}: JournalEntryMediaListProps) {
  const { t: tJournal, i18n } = useTranslation('journal')
  const { openImage, openMessage, openModel } = useMediaViewer()
  const { recordJournalDiscovery, recordJournalEntryStep } =
    useExpeditionProgress()
  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })
  const recordDiscovery = (hotspot: MediaHotspotCopy) => {
    if (hotspot.journalDiscoveryId) {
      recordJournalDiscovery(module.id, hotspot.journalDiscoveryId)
    }
  }
  const getViewerLabel = (
    media: Exclude<MediaAssetDefinition, { type: 'track' }>,
  ) => {
    if (
      media.type === 'image' &&
      entry.tool?.type === 'flashlightImageFinder'
    ) {
      return tJournal('openFlashlightFinder', { title: entry.title })
    }

    if (media.type === 'message') {
      return tJournal('openMessage', { title: entry.title })
    }

    if (media.type === 'model') {
      return tJournal('openModel', { title: entry.title })
    }

    return tJournal('openImage', { title: entry.title })
  }

  const openViewer = (
    media: Exclude<MediaAssetDefinition, { type: 'track' }>,
    origin: Element,
  ) => {
    const onOpenStep = media.journalSteps?.onOpen
    const onOpen = onOpenStep
      ? () => recordJournalEntryStep(module.id, onOpenStep)
      : undefined

    if (media.type === 'image') {
      openImage(
        media.viewer
          ? {
              title: translate(media.viewer.title),
              description: translate(media.viewer.description),
              alt: translate(media.viewer.alt),
              src: media.src,
              hotspots: translateMediaHotspots(media.hotspots, translate),
            }
          : {
              title: entry.title,
              description: entry.summary,
              alt: media.alt ? translate(media.alt) : (entry.imageAlt ?? ''),
              src: media.src,
              hotspots: translateMediaHotspots(media.hotspots, translate),
            },
        {
          origin,
          onOpen,
          onHotspotHover: recordDiscovery,
          onHotspotSelect: recordDiscovery,
        },
      )
      return
    }

    if (media.type === 'message') {
      openMessage(translateMessageViewerContent(media.content, translate), {
        origin,
        onOpen,
        onHotspotHover: recordDiscovery,
        onHotspotSelect: recordDiscovery,
      })
      return
    }

    openModel(
      {
        ...media.content,
        title: translate(media.content.title),
        description: media.content.description
          ? translate(media.content.description)
          : undefined,
        hotspots: translateMediaHotspots(media.content.hotspots, translate),
      },
      {
        origin,
        onOpen,
        onHotspotHover: recordDiscovery,
        onHotspotSelect: recordDiscovery,
      },
    )
  }

  return (
    <ul
      className={`flex max-w-full flex-wrap items-start gap-3 ${
        alignment === 'right' ? 'ml-auto justify-end' : 'justify-start'
      } ${className}`}
    >
      {media.map((item, index) => {
        const label = item.type === 'track' ? '' : getViewerLabel(item)
        const startStepId =
          item.type === 'track' ? item.journalSteps?.onStart : undefined
        const endStepId =
          item.type === 'track' ? item.journalSteps?.onEnd : undefined
        const thumbnail =
          item.type === 'image'
            ? (item.thumbnail ?? item.src)
            : item.type === 'track'
              ? undefined
              : item.thumbnail

        return (
          <li key={`${entry.id}-media-${index}`} className="shrink-0">
            {item.type === 'track' ? (
              <div className="relative w-fit pt-4">
                <span
                  aria-hidden="true"
                  className="absolute -top-4 -right-4 text-pine"
                >
                  {item.track.type === 'audio' ? (
                    <MusicNoteIcon className="size-8" />
                  ) : (
                    <VideoIcon className="size-8" />
                  )}
                </span>
                <TrackPlayButton
                  track={item.track}
                  onStart={
                    startStepId
                      ? () => recordJournalEntryStep(module.id, startStepId)
                      : undefined
                  }
                  onEnd={
                    endStepId
                      ? () => recordJournalEntryStep(module.id, endStepId)
                      : undefined
                  }
                />
              </div>
            ) : item.type === 'image' &&
              entry.tool?.type === 'flashlightImageFinder' ? (
              <FlashlightJournalMedia
                entry={entry}
                media={item}
                module={module}
                label={label}
                viewerLabel={tJournal('openImage', { title: entry.title })}
                onOpenViewer={(origin) => openViewer(item, origin)}
                translate={translate}
              />
            ) : (
              <PaperclipFrame>
                <button
                  type="button"
                  className="group block max-w-52 rounded-md p-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                  aria-label={label}
                  onClick={(event) => openViewer(item, event.currentTarget)}
                >
                  {thumbnail ? (
                    <img
                      src={thumbnail}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-24 w-40 rounded-md object-cover -rotate-8 transition-transform duration-200 ease-out group-hover:-rotate-3 group-focus-visible:rotate-0 motion-reduce:transition-none"
                    />
                  ) : (
                    <span className="inline-flex min-h-12 items-center rounded-md bg-surface px-3 py-2 text-sm text-pine">
                      {label}
                    </span>
                  )}
                </button>
              </PaperclipFrame>
            )}
          </li>
        )
      })}
    </ul>
  )
}
