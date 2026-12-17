/**
  File: useHotspotGroups.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Group nearby hotspots into clusters, the same way points of interest cluster.

  Usage:
  - Called by MapHotspotLayer inside the map.

  Notes:
  - Uses the cluster radius from the map settings panel and the shared cluster zoom settings.
 */

// React
import { useMemo } from 'react'

// Map library
import { useMap } from 'react-map-gl/maplibre'

// Application code
import { poiClusterSettings } from '@/mapping/map-settings/globalMapSettings'
import { useMapControls } from '../components/MapControlsContext'
import { clusterMapPois } from '../map-functions/clusterMapPois'
import { secondsToMilliseconds } from '../map-functions/mapAnimationFunctions'
import { useMapViewport } from '../map-components/useMapViewport'
import type { MapHotspotDefinition } from './types'

export function useHotspotGroups(hotspots: readonly MapHotspotDefinition[]) {
  const { current: mapRef } = useMap()
  const map = mapRef?.getMap() ?? null
  const { poiClusterRadius } = useMapControls()
  const { mapViewport } = useMapViewport(map, false)

  const groups = useMemo(
    () => clusterMapPois(hotspots, map, poiClusterRadius, mapViewport?.zoom),
    [hotspots, map, poiClusterRadius, mapViewport?.zoom],
  )

  // Function: Zoom in on a cluster so its hotspots separate.
  const zoomToCluster = (
    coordinates: [number, number],
    expansionZoom: number,
  ) => {
    map?.easeTo({
      center: coordinates,
      zoom: Math.min(
        map.getMaxZoom(),
        expansionZoom + poiClusterSettings.zoomOvershoot,
      ),
      duration: secondsToMilliseconds(poiClusterSettings.zoomDurationSeconds),
    })
  }

  return { groups, zoomToCluster }
}
