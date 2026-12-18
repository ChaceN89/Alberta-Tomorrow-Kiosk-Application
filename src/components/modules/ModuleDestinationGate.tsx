/**
  File: ModuleDestinationGate.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show a destination only when its required checkpoints are reached; otherwise explain what is missing.

  Usage:
  - Wraps the activity, quiz, fieldwork, and map pages of a module.

  Notes:
  - Locked learners get a link back to the launcher instead of a dead end.
  - Destinations without requirements always render their children.
 */

// React
import type { ReactNode } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { LockIcon } from '@/components/icons/LockIcon'
import type { ModuleDestination } from '@/modules/destination'
import { getMissingCheckpoints } from '@/modules/destinationRequirements'
import type { LearningModule } from '@/modules/types'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { MissingCheckpointList } from './MissingCheckpointList'

type ModuleDestinationGateProps = {
  module?: LearningModule // Without a module there is nothing to lock, so the children always render.
  destination: ModuleDestination
  children: ReactNode
  isFullScreen?: boolean // Center the locked panel on a page without the site layout.
}

export function ModuleDestinationGate({
  module,
  destination,
  children,
  isFullScreen = false,
}: ModuleDestinationGateProps) {
  const { t } = useTranslation('global')
  const { isCheckpointReached } = useExpeditionProgress()
  const missing = module
    ? getMissingCheckpoints(module, destination, (id) =>
        isCheckpointReached(module.id, id),
      )
    : []

  if (!module || missing.length === 0) return <>{children}</>

  const lockedPanel = (
    <section
      aria-labelledby="locked-title"
      className="panel w-full max-w-2xl space-y-5"
    >
      <div className="space-y-4 text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-canvas text-pine">
          <LockIcon className="size-11" />
        </span>
        <h1 id="locked-title">{t('launcher.lockedTitle')}</h1>
      </div>
      <p className="text-muted">{t('launcher.lockedDescription')}</p>
      <MissingCheckpointList
        module={module}
        checkpointIds={missing}
        display="full"
      />
    </section>
  )

  return isFullScreen ? (
    <main className="grid h-full min-h-0 place-items-center overflow-y-auto bg-canvas p-6">
      {lockedPanel}
    </main>
  ) : (
    <div className="grid min-h-80 place-items-center p-6">{lockedPanel}</div>
  )
}
