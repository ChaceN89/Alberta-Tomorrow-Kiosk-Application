/**
  File: FlashlightImageFinderExample.tsx | Author: Chace Nielson
  Date Created: Dec 14, 2026
  Date Updated: Dec 16, 2026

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
  const { i18n } = useTranslation('global')
  const targetLabels: Record<string, string> = {
    'fox-den-flashlight-den': 'Den',
    'fox-den-flashlight-food-chamber': 'Food chamber',
    'fox-den-flashlight-entrance-1': 'Entrance 1',
    'fox-den-flashlight-entrance-2': 'Entrance 2',
  }
  const targets = foxDenFlashlightImage.hotspots.map((hotspot) => {
    const id = hotspot.journalDiscoveryId

    return {
      id,
      label: targetLabels[id] ?? 'Search area',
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
        <h2 id="developer-flashlight-finder-title">Flashlight image finder</h2>
        <p className="text-muted">
          Search an image with a moving beam and select each area you find.
        </p>
        <p className="text-sm text-muted">
          This example does not save journal or expedition progress.
        </p>
      </div>
      <div className="panel flex flex-wrap items-center justify-between gap-4 p-5 md:p-6">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">Search the fox-den illustration</h3>
          <p className="text-sm text-muted">
            Move your pointer or finger across the image, or use the arrow keys.
            Select an area when it appears in the light.
          </p>
        </div>
        <FlashlightImageFinder
          imageSrc={foxDenFlashlightImage.src}
          imageAlt={i18n.t(foxDenFlashlightImage.viewer.alt, {
            ns: 'wildlifeFinder',
            defaultValue: foxDenFlashlightImage.viewer.alt,
          })}
          title="Search the fox-den illustration"
          instructions="Move your pointer or finger across the image, or use the arrow keys. Select an area when it appears in the light."
          targets={targets}
        />
      </div>
    </section>
  )
}
