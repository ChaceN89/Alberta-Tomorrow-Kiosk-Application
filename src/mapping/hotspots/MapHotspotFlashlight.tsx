/**
  File: MapHotspotFlashlight.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Open the flashlight game for a map hotspot and report each target found.

  Usage:
  - Mounted by MapHotspotLayer while a flashlight hotspot is active; it opens immediately.

  Notes:
  - The hotspot is found when every target has been found.
 */

// Application code
import { FlashlightImageFinder } from '@/module-tools/flashlight-image-finder/components/FlashlightImageFinder'
import type { useHotspotActions } from './useHotspotActions'
import type { MapHotspotAction, MapHotspotDefinition } from './types'

type MapHotspotFlashlightProps = {
  hotspot: MapHotspotDefinition
  action: Extract<MapHotspotAction, { type: 'flashlight' }>
  actions: ReturnType<typeof useHotspotActions>
}

export function MapHotspotFlashlight({
  hotspot,
  action,
  actions,
}: MapHotspotFlashlightProps) {
  const { translate, reached } = actions
  const { media } = action

  const targets = media.hotspots.flatMap((inner) => {
    const id = inner.checkpointId
    if (!id) return []
    return [
      {
        id,
        label: translate(action.targetLabels[id] ?? inner.description),
        description: translate(inner.description),
        position: inner.position,
        radius: 0.07,
      },
    ]
  })

  return (
    <FlashlightImageFinder
      defaultOpen
      imageSrc={media.src}
      imageAlt={media.viewer ? translate(media.viewer.alt) : ''}
      title={
        media.viewer
          ? translate(media.viewer.title)
          : translate(hotspot.titleKey)
      }
      instructions={translate(action.instructionsKey)}
      targets={targets}
      initialFoundTargetIds={targets
        .map((target) => target.id)
        .filter((id) => reached.has(id))}
      allowReset={false}
      renderTrigger={() => null}
      onTargetFound={(id) => actions.markInnerSeen(hotspot, id)}
      onClose={actions.closeFlashlight}
    />
  )
}
