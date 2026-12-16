/**
  File: FlashlightImageFinderExample.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Demonstrate the flashlight finder using the fox-den illustration.

  Usage:
  - Rendered in ModuleToolExamples.

  Notes:
  - Found targets remain local to the example and do not update journal progress.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { FlashlightImageFinder } from '@/module-tools/flashlight-image-finder/components/FlashlightImageFinder'
import { foxDenFlashlightImage } from '@/modules/testing-foxes-of-alberta/data/images'

export function FlashlightImageFinderExample() {
  const { t, i18n } = useTranslation('development')
  const targetLabels: Record<string, string> = {
    'fox-den-flashlight-den': t('flashlightFinderTargets.den'),
    'fox-den-flashlight-food-chamber': t('flashlightFinderTargets.foodChamber'),
    'fox-den-flashlight-entrance-1': t('flashlightFinderTargets.entrance1'),
    'fox-den-flashlight-entrance-2': t('flashlightFinderTargets.entrance2'),
  }
  const targets = foxDenFlashlightImage.hotspots.map((hotspot) => {
    const id = hotspot.journalDiscoveryId

    return {
      id,
      label: targetLabels[id] ?? t('flashlightFinderTargets.otherArea'),
      description: i18n.t(hotspot.description, {
        ns: 'wildlifeFinder',
        defaultValue: hotspot.description,
      }),
      position: hotspot.position,
      radius: 0.07,
    }
  })

  return (
    <section
      aria-labelledby="developer-flashlight-finder-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2 id="developer-flashlight-finder-title">
          {t('flashlightFinderExample')}
        </h2>
        <p className="text-muted">{t('flashlightFinderExampleDescription')}</p>
        <p className="text-sm text-muted">
          {t('flashlightFinderExampleProgressNote')}
        </p>
      </div>
      <div className="panel flex flex-wrap items-center justify-between gap-4 p-5 md:p-6">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">{t('flashlightFinderTitle')}</h3>
          <p className="text-sm text-muted">
            {t('flashlightFinderInstructions')}
          </p>
        </div>
        <FlashlightImageFinder
          imageSrc={foxDenFlashlightImage.src}
          imageAlt={i18n.t(foxDenFlashlightImage.viewer.alt, {
            ns: 'wildlifeFinder',
            defaultValue: foxDenFlashlightImage.viewer.alt,
          })}
          title={t('flashlightFinderTitle')}
          instructions={t('flashlightFinderInstructions')}
          targets={targets}
        />
      </div>
    </section>
  )
}
