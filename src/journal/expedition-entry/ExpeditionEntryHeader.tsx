/**
  File: ExpeditionEntryHeader.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Render the module title, progress, and viewable journal image.

  Usage:
  - Rendered at the top of an ExpeditionEntry.

  Notes:
  - Uses the same progress value for both the peak and its localized status.
 */

// Application code
import {
  ExpeditionPeak,
  ExpeditionStatusText,
} from '@/components/modules/ExpeditionPeak'
import { ModuleTitle } from '@/components/modules/ModuleTitle'
import { useMediaViewer } from '@/module-tools/media-viewer/hooks/useMediaViewer'
import { PaperclipFrame } from './PaperclipFrame'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { ExpeditionProgress } from '@/save-data/expedition-progress'
import type { LearningModule } from '@/modules/types'

type ExpeditionEntryHeaderProps = {
  module: LearningModule
  progress: ExpeditionProgress
}

// Pair the module's localized title and progress with its representative image.
export function ExpeditionEntryHeader({
  module,
  progress,
}: ExpeditionEntryHeaderProps) {
  const { t: tJournal } = useTranslation('journal')
  const { t: tModule } = useTranslation(module.translationNamespace)
  const { openImage } = useMediaViewer()
  const title = tModule(module.titleKey)
  const percentComplete =
    progress.total === 0
      ? 0
      : Math.round((progress.completed / progress.total) * 100)

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-1 basis-64 items-center gap-4">
        <div className="flex shrink-0 flex-col items-center">
          <ExpeditionPeak progress={progress} className="size-20" />
          <p className="text-sm font-semibold text-pine">
            {tJournal('percentageComplete', { percent: percentComplete })}
          </p>
        </div>
        <div className="min-w-0 text-center">
          <h3 className="text-xl font-semibold">
            <ModuleTitle module={module} />
          </h3>
          <p className="text-sm font-semibold text-pine">
            <ExpeditionStatusText progress={progress} />
          </p>
        </div>
      </div>
      <PaperclipFrame className="ml-auto shrink-0">
        <button
          type="button"
          className="group block rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          aria-label={tJournal('openImage', { title })}
          onClick={(event) =>
            openImage(
              {
                title,
                description: tModule(module.descriptionKey),
                alt: title,
                src: module.journalImage,
              },
              { origin: event.currentTarget },
            )
          }
        >
          <img
            src={module.journalImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-32 w-52 rounded-md object-cover -rotate-3 transition-transform duration-200 ease-out group-hover:rotate-0 group-focus-visible:rotate-0 motion-reduce:transition-none"
          />
        </button>
      </PaperclipFrame>
    </header>
  )
}
