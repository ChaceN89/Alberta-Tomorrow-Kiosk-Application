/**
  File: LayerInspector.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Let players point at the map to see which layers, and which named parts, are there.

  Usage:
  - Rendered inside the map by ExploreMapExperience next to the layer renderer.

  Notes:
  - Hovering shows the popup; clicking pins it until the player clicks empty map or closes it.
  - Touch screens have no hover, so a tap pins the popup.
  - Clicks on markers are ignored so POIs and hotspots keep their own behaviour.
 */

// React
import { useEffect, useState } from 'react'

// Map library
import { useMap } from 'react-map-gl/maplibre'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useStudyAreaContext } from '../study-areas/StudyAreaContext'
import { getLayerHits } from './layerHits'
import type { LayerHit } from './layerHits'
import { LayerInspectorPopup } from './LayerInspectorPopup'
import { useMapLayersContext } from './MapLayersContext'

type Inspection = {
  coordinates: [number, number]
  hits: LayerHit[]
}

export function LayerInspector() {
  const { current: mapRef } = useMap()
  const { layers, isLayerVisible } = useMapLayersContext()
  const { namespace } = useStudyAreaContext()
  const { i18n } = useTranslation()
  const [hovered, setHovered] = useState<Inspection | null>(null)
  const [pinned, setPinned] = useState<Inspection | null>(null)

  useEffect(() => {
    const map = mapRef?.getMap()
    if (!map) return

    const inspect = (event: {
      point: { x: number; y: number }
      lngLat: { lng: number; lat: number }
    }): Inspection | null => {
      const hits = getLayerHits(map, event.point, layers, isLayerVisible)
      return hits.length > 0
        ? { coordinates: [event.lngLat.lng, event.lngLat.lat], hits }
        : null
    }
    const handleMove = (event: Parameters<typeof inspect>[0]) => {
      const inspection = inspect(event)
      map.getCanvas().style.cursor = inspection ? 'pointer' : ''
      setHovered(inspection)
    }
    const handleLeave = () => setHovered(null)
    const handleClick = (
      event: Parameters<typeof inspect>[0] & {
        originalEvent: MouseEvent
      },
    ) => {
      if (event.originalEvent.target !== map.getCanvas()) return
      setPinned(inspect(event))
    }
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPinned(null)
    }

    map.on('mousemove', handleMove)
    map.getCanvas().addEventListener('mouseleave', handleLeave)
    map.on('click', handleClick)
    window.addEventListener('keydown', handleEscape)
    return () => {
      map.off('mousemove', handleMove)
      map.getCanvas().removeEventListener('mouseleave', handleLeave)
      map.off('click', handleClick)
      window.removeEventListener('keydown', handleEscape)
      map.getCanvas().style.cursor = ''
    }
  }, [mapRef, layers, isLayerVisible])

  const shown = pinned ?? hovered
  const sections = (shown?.hits ?? []).flatMap((hit) => {
    const layer = layers.find((entry) => entry.id === hit.layerId)
    if (!layer || !isLayerVisible(layer)) return []
    return [
      {
        id: layer.id,
        title: i18n.t(layer.titleKey, {
          ns: namespace,
          defaultValue: layer.titleKey,
        }),
        names: hit.names,
      },
    ]
  })

  if (!shown || sections.length === 0) return null

  return (
    <LayerInspectorPopup
      coordinates={shown.coordinates}
      isPinned={pinned !== null}
      sections={sections}
      onClose={() => setPinned(null)}
    />
  )
}
