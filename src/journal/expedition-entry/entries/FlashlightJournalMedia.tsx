/**
  File: FlashlightJournalMedia.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Launch a journal image through the flashlight finder instead of the media viewer.

  Usage:
  - Rendered by JournalEntryMediaList for flashlight-tool journal entries.

  Notes:
  - Required finds use the entry's persisted journal discoveries.
 */

// Application code
import { FlashlightImageFinder } from '@/module-tools/flashlight-image-finder/components/FlashlightImageFinder'
import type { ImageMediaAssetDefinition, LearningModule } from '@/modules/types'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { PaperclipFrame } from '../PaperclipFrame'
import type { JournalEntry } from './types'

type FlashlightJournalMediaProps = {
  entry: JournalEntry
  media: ImageMediaAssetDefinition
  module: LearningModule
  label: string
  viewerLabel: string
  onOpenViewer: (origin: Element) => void
  translate: (key: string) => string
}

export function FlashlightJournalMedia({
  entry,
  media,
  module,
  label,
  viewerLabel,
  onOpenViewer,
  translate,
}: FlashlightJournalMediaProps) {
  const {
    unlockCheckpoint,
    recordJournalDiscovery,
    recordJournalEntryStep,
    isJournalDiscoveryComplete,
  } = useExpeditionProgress()
  const tool = entry.tool

  if (tool?.type !== 'flashlightImageFinder') return null

  const targets = media.hotspots.flatMap((hotspot) => {
    const id = hotspot.journalDiscoveryId
    if (!id) return []

    return [
      {
        id,
        label: translate(tool.targetLabels[id] ?? hotspot.description),
        description: translate(hotspot.description),
        position: hotspot.position,
        radius: 0.07,
      },
    ]
  })
  const initialFoundTargetIds = entry.requiredDiscoveries.filter((id) =>
    isJournalDiscoveryComplete(module.id, id),
  )
  const isSearchComplete =
    entry.requiredDiscoveries.length > 0 &&
    initialFoundTargetIds.length === entry.requiredDiscoveries.length
  const imageAlt = media.viewer?.alt
    ? translate(media.viewer.alt)
    : media.alt
      ? translate(media.alt)
      : (entry.imageAlt ?? '')

  return (
    <FlashlightImageFinder
      imageSrc={media.src}
      imageAlt={imageAlt}
      title={entry.title}
      instructions={translate(tool.instructions)}
      targets={targets}
      initialFoundTargetIds={initialFoundTargetIds}
      allowReset={false}
      onOpen={() => {
        unlockCheckpoint(module.id, entry.id)
        const onOpenStep = media.journalSteps?.onOpen
        if (onOpenStep) recordJournalEntryStep(module.id, onOpenStep)
      }}
      onTargetFound={(id) => recordJournalDiscovery(module.id, id)}
      renderTrigger={(openFinder) => (
        <PaperclipFrame>
          <button
            type="button"
            className="group block max-w-52 rounded-md p-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            aria-label={isSearchComplete ? viewerLabel : label}
            onClick={(event) => {
              if (isSearchComplete) {
                onOpenViewer(event.currentTarget)
              } else {
                openFinder()
              }
            }}
          >
            <img
              src={media.thumbnail ?? media.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-24 w-40 rounded-md object-cover -rotate-8 transition-transform duration-200 ease-out group-hover:-rotate-3 group-focus-visible:rotate-0 motion-reduce:transition-none"
            />
          </button>
        </PaperclipFrame>
      )}
    />
  )
}
