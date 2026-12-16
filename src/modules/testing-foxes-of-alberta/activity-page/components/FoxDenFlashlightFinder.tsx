/**
  File: FoxDenFlashlightFinder.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Connect the fox-den flashlight search to its in-progress journal checkpoint.

  Usage:
  - Rendered on the foxes activity page.

  Notes:
  - Opening unlocks the entry; finding every configured area completes it.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { FlashlightImageFinder } from '@/module-tools/flashlight-image-finder/components/FlashlightImageFinder'
import type { ModuleActivityProps } from '@/modules/types'
import { foxDenFlashlightImage } from '../../data/images'
import { foxDenFlashlightOpenedCheckpoint } from '../../journal/checkpoints'

type FoxDenFlashlightFinderProps = Pick<
  ModuleActivityProps,
  'unlockCheckpoint' | 'recordJournalDiscovery' | 'isJournalDiscoveryComplete'
>

export function FoxDenFlashlightFinder({
  unlockCheckpoint,
  recordJournalDiscovery,
  isJournalDiscoveryComplete,
}: FoxDenFlashlightFinderProps) {
  const { t } = useTranslation('wildlifeFinder')
  const targetLabels: Record<string, string> = {
    'fox-den-flashlight-den': t('activity.flashlight.targets.den'),
    'fox-den-flashlight-food-chamber': t(
      'activity.flashlight.targets.foodChamber',
    ),
    'fox-den-flashlight-entrance-1': t('activity.flashlight.targets.entrance1'),
    'fox-den-flashlight-entrance-2': t('activity.flashlight.targets.entrance2'),
  }
  const targets = foxDenFlashlightImage.hotspots.map((hotspot) => ({
    id: hotspot.journalDiscoveryId,
    label: targetLabels[hotspot.id],
    description: t(hotspot.description),
    position: hotspot.position,
    radius: 0.07,
  }))
  const initialFoundTargetIds = targets
    .filter((target) => isJournalDiscoveryComplete(target.id))
    .map((target) => target.id)

  return (
    <section aria-labelledby="fox-den-flashlight-title" className="space-y-4">
      <div className="space-y-2">
        <h2 id="fox-den-flashlight-title">
          {t('activity.flashlight.heading')}
        </h2>
        <p className="text-muted">{t('activity.flashlight.description')}</p>
      </div>
      <div className="panel flex flex-wrap items-center justify-between gap-4 p-5 md:p-6">
        <FlashlightImageFinder
          imageSrc={foxDenFlashlightImage.src}
          imageAlt={t(foxDenFlashlightImage.viewer.alt)}
          title={t(foxDenFlashlightImage.viewer.title)}
          instructions={t('activity.flashlight.instructions')}
          openLabel={t('activity.flashlight.open')}
          targets={targets}
          initialFoundTargetIds={initialFoundTargetIds}
          allowReset={false}
          onOpen={() => unlockCheckpoint(foxDenFlashlightOpenedCheckpoint)}
          onTargetFound={recordJournalDiscovery}
        />
      </div>
    </section>
  )
}
