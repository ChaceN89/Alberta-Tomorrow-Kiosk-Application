/**
  File: MapObjectLayer.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Place the study area's 3D objects on the map once their models have loaded.

  Usage:
  - Rendered inside the map by ExploreMapExperience.

  Notes:
  - Objects are added again after a basemap change, which clears custom layers.
  - A model that fails to load is skipped and logged; the rest of the map keeps working.
 */

// React
import { useEffect } from 'react'

// Map library
import { useMap } from 'react-map-gl/maplibre'

// Application code
import { createMapObjectLayer, getObjectLayerId } from './createMapObjectLayer'
import { loadObjModel } from './loadObjModel'
import type { MapObjectDefinition } from './types'

export function MapObjectLayer({
  objects,
}: {
  objects: readonly MapObjectDefinition[]
}) {
  const { current: mapRef } = useMap()

  useEffect(() => {
    const map = mapRef?.getMap()
    if (!map) return

    let isCancelled = false
    const layers = new Map<string, ReturnType<typeof createMapObjectLayer>>()

    const addAll = () => {
      layers.forEach((layer) => {
        if (!map.getLayer(layer.id)) map.addLayer(layer)
      })
    }

    objects.forEach((object) => {
      loadObjModel(object)
        .then((model) => {
          if (isCancelled) return
          layers.set(object.id, createMapObjectLayer(object, model))
          addAll()
        })
        .catch((error: unknown) => {
          console.error(`Unable to load map object "${object.id}"`, error)
        })
    })
    map.on('style.load', addAll)

    return () => {
      isCancelled = true
      map.off('style.load', addAll)
      objects.forEach((object) => {
        const id = getObjectLayerId(object.id)
        if (map.getLayer(id)) map.removeLayer(id)
      })
    }
  }, [mapRef, objects])

  return null
}
