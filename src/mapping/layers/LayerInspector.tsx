/**
  File: LayerInspector.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Let players point at the map to see which layers, and which named parts, are there.

  Usage:
  - Rendered inside the map by ExploreMapExperience next to the layer renderer.

  Notes:
  - Hovering shows the popup after 200 ms without pointer movement.
  - Clicking pins it immediately until the player clicks empty map or closes it.
  - Hovering remains available during flight, but flight clicks are reserved for steering.
  - Touch screens have no hover, so a tap pins the popup.
  - Clicks on markers are ignored so POIs and hotspots keep their own behaviour.
 */

// React
import { useEffect, useRef, useState } from 'react'

// Map library
import { useMap } from 'react-map-gl/maplibre'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useMapControls } from '../components/MapControlsContext'
import { useStudyAreaContext } from '../study-areas/StudyAreaContext'
import { getLayerTitle } from './getLayerTitle'
import { getLayerHits } from './layerHits'
import type { LayerHit } from './layerHits'
import { LayerInspectorPopup } from './LayerInspectorPopup'
import { useMapLayersContext } from './MapLayersContext'

type Inspection = {
  coordinates: [number, number]
  hits: LayerHit[]
}

const HOVER_DELAY_MS = 200

export function LayerInspector() {
  const { current: mapRef } = useMap()
  const { layers, isLayerVisible } = useMapLayersContext()
  const { namespace, mapKey } = useStudyAreaContext()
  const { reachCheckpoint } = useExpeditionProgress()
  const { isFlyoverEnabled } = useMapControls()
  const { i18n } = useTranslation()
  const [hovered, setHovered] = useState<Inspection | null>(null)
  const [pinned, setPinned] = useState<Inspection | null>(null)
  const inspectedLayerIds = useRef(new Set<string>())

  useEffect(() => {
    const map = mapRef?.getMap()
    if (!map) return
    let hoverTimer: ReturnType<typeof window.setTimeout> | null = null

    const inspect = (event: {
      point: { x: number; y: number }
      lngLat: { lng: number; lat: number }
    }): Inspection | null => {
      const hits = getLayerHits(map, event.point, layers, isLayerVisible)
      return hits.length > 0
        ? { coordinates: [event.lngLat.lng, event.lngLat.lat], hits }
        : null
    }
    const recordInspection = (inspection: Inspection) => {
      if (namespace === 'mapping') return

      inspection.hits.forEach((hit) => {
        if (inspectedLayerIds.current.has(hit.layerId)) return
        const layer = layers.find((entry) => entry.id === hit.layerId)
        const checkpointId = layer?.checkpoints?.onInspect
        if (!checkpointId || !layer || !isLayerVisible(layer)) return
        inspectedLayerIds.current.add(hit.layerId)
        reachCheckpoint(mapKey, checkpointId)
      })
    }
    const clearHoverTimer = () => {
      if (hoverTimer === null) return
      window.clearTimeout(hoverTimer)
      hoverTimer = null
    }
    const handleMove = (event: Parameters<typeof inspect>[0]) => {
      const inspection = inspect(event)
      map.getCanvas().style.cursor = inspection ? 'pointer' : ''
      setHovered(null)
      clearHoverTimer()
      if (!inspection) return

      hoverTimer = window.setTimeout(() => {
        hoverTimer = null
        setHovered(inspection)
        recordInspection(inspection)
      }, HOVER_DELAY_MS)
    }
    const handleLeave = () => {
      clearHoverTimer()
      setHovered(null)
    }
    const handleClick = (
      event: Parameters<typeof inspect>[0] & {
        originalEvent: MouseEvent
      },
    ) => {
      if (isFlyoverEnabled) return
      if (event.originalEvent.target !== map.getCanvas()) return
      clearHoverTimer()
      const inspection = inspect(event)
      setHovered(inspection)
      setPinned(inspection)
      if (inspection) recordInspection(inspection)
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
      clearHoverTimer()
      map.getCanvas().style.cursor = ''
    }
  }, [
    mapRef,
    layers,
    isLayerVisible,
    mapKey,
    namespace,
    reachCheckpoint,
    isFlyoverEnabled,
  ])

  const shown = isFlyoverEnabled ? hovered : (pinned ?? hovered)
  const sections = (shown?.hits ?? []).flatMap((hit) => {
    const layer = layers.find((entry) => entry.id === hit.layerId)
    if (!layer || !isLayerVisible(layer)) return []
    return [
      {
        id: layer.id,
        title: getLayerTitle(i18n, layer, namespace),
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
