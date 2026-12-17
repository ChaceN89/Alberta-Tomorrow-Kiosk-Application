/**
  File: MapHotspotLayer.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render a study area's hotspots on the map and open them through the right tool.

  Usage:
  - Pass as the map content of AlbertaMap with the module and the area's hotspots.

  Notes:
  - Nearby hotspots group into the same count markers the POIs use.
  - Hotspots are separate from the major POI markers and from media viewer hotspots.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { MapPoiClusterMarker } from '../components/MapPoiClusterMarker'
import type { LearningModule } from '@/modules/types'
import { MapHotspotFlashlight } from './MapHotspotFlashlight'
import { MapHotspotMarker } from './MapHotspotMarker'
import { MapHotspotTooltip } from './MapHotspotTooltip'
import { useHotspotActions } from './useHotspotActions'
import { useHotspotGroups } from './useHotspotGroups'
import type { MapHotspotDefinition } from './types'

type MapHotspotLayerProps = {
  module: LearningModule
  hotspots: readonly MapHotspotDefinition[]
}

export function MapHotspotLayer({ module, hotspots }: MapHotspotLayerProps) {
  const { t } = useTranslation('mapping')
  const actions = useHotspotActions(module)
  const { groups, zoomToCluster } = useHotspotGroups(hotspots)
  const { translate, reached } = actions
  const tooltipHotspot = hotspots.find(
    (hotspot) => hotspot.id === actions.tooltipId,
  )
  const flashlightHotspot = hotspots.find(
    (hotspot) => hotspot.id === actions.flashlightId,
  )

  return (
    <>
      {groups.flatMap((group) => {
        // A cluster holding the open tooltip stays spread out so the tooltip keeps its marker.
        if (
          group.type === 'cluster' &&
          !group.pois.some((hotspot) => hotspot.id === actions.tooltipId)
        ) {
          return [
            <MapPoiClusterMarker
              key={group.id}
              coordinates={group.coordinates}
              count={group.pois.length}
              isActive={false}
              label={t('hotspots.cluster', { count: group.pois.length })}
              onClick={() =>
                zoomToCluster(group.coordinates, group.expansionZoom)
              }
            />,
          ]
        }

        return (group.type === 'cluster' ? group.pois : [group.poi]).map(
          (hotspot) => (
            <MapHotspotMarker
              key={hotspot.id}
              coordinates={hotspot.coordinates}
              title={translate(hotspot.titleKey)}
              isFound={reached.has(hotspot.checkpointId)}
              isSelected={actions.tooltipId === hotspot.id}
              onOpen={(origin) => actions.activate(hotspot, origin)}
            />
          ),
        )
      })}
      {tooltipHotspot?.action.type === 'tooltip' && (
        <MapHotspotTooltip
          coordinates={tooltipHotspot.coordinates}
          title={translate(tooltipHotspot.titleKey)}
          description={translate(tooltipHotspot.action.descriptionKey)}
          onClose={actions.closeTooltip}
        />
      )}
      {flashlightHotspot?.action.type === 'flashlight' && (
        <MapHotspotFlashlight
          key={flashlightHotspot.id}
          hotspot={flashlightHotspot}
          action={flashlightHotspot.action}
          actions={actions}
        />
      )}
    </>
  )
}
