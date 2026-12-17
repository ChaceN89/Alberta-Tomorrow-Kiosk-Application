/**
  File: useGlobalMapSettingsSync.ts | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Keep the Map global settings in step with the saved settings: apply them to the map and save changes.

  Usage:
  - Called by AlbertaMap with the map controls and the POI cluster radius setter.

  Notes:
  - Saved choices are applied when the map is ready, and again after anything that resets the map
    to its defaults, so the player's choices always win over a module's defaults.
  - Handlers returned here save the player's changes; applying saved values does not re-save them.
 */

// React
import { useCallback, useEffect, useRef } from 'react'

// Application code
import {
  albertaBoundarySettings,
  getStartupBasemapStyleId,
  poiClusterSettings,
  terrainSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { useMapSettings } from '@/save-data/map-settings'
import type { MapControllerControlsProps } from '../components/MapControlsContext'

type GlobalMapSettingsSyncOptions = {
  controls: MapControllerControlsProps
  setPoiClusterRadius: (radius: number) => void
  startSatellite?: boolean // The module's default basemap, used when nothing is saved.
}

export function useGlobalMapSettingsSync({
  controls,
  setPoiClusterRadius,
  startSatellite,
}: GlobalMapSettingsSyncOptions) {
  const { global, updateGlobal, resetGlobal } = useMapSettings()
  const latest = useRef({ controls, global, setPoiClusterRadius })
  useEffect(() => {
    latest.current = { controls, global, setPoiClusterRadius }
  })

  // Function: Apply every saved global choice that differs from the map right now.
  const applySaved = useCallback(async () => {
    const { controls: current, global: saved } = latest.current

    if (
      saved.basemapStyleId &&
      saved.basemapStyleId !== current.basemapStyleId
    ) {
      await current.onBasemapStyleChange(saved.basemapStyleId)
    }
    const map = latest.current.controls
    if (
      saved.isHillshadeEnabled !== undefined &&
      saved.isHillshadeEnabled !== map.isHillshadeEnabled
    ) {
      map.onHillshadeChange(saved.isHillshadeEnabled)
    }
    if (
      saved.isAlbertaBoundaryEnabled !== undefined &&
      saved.isAlbertaBoundaryEnabled !== map.isAlbertaBoundaryEnabled
    ) {
      map.onAlbertaBoundaryChange(saved.isAlbertaBoundaryEnabled)
    }
    if (
      saved.isAlbertaBoundaryWallEnabled !== undefined &&
      saved.isAlbertaBoundaryWallEnabled !== map.isAlbertaBoundaryWallEnabled
    ) {
      map.onAlbertaBoundaryWallChange(saved.isAlbertaBoundaryWallEnabled)
    }
    if (
      saved.terrainExaggeration !== undefined &&
      saved.terrainExaggeration !== map.terrainExaggeration
    ) {
      map.onTerrainExaggerationChange(saved.terrainExaggeration)
    }
    if (saved.poiClusterRadius !== undefined) {
      latest.current.setPoiClusterRadius(saved.poiClusterRadius)
    }
  }, [])

  const hasAppliedOnStart = useRef(false)
  useEffect(() => {
    if (!controls.isMapReady || hasAppliedOnStart.current) return
    hasAppliedOnStart.current = true
    void applySaved()
  }, [controls.isMapReady, applySaved])

  // Function: Forget the saved global choices and put the map back to its defaults.
  const resetGlobalSettings = useCallback(async () => {
    const { controls: current } = latest.current
    resetGlobal()
    await current.onBasemapStyleChange(getStartupBasemapStyleId(startSatellite))
    current.onHillshadeChange(terrainSettings.hillshadingDefault)
    current.onAlbertaBoundaryChange(albertaBoundarySettings.enabledByDefault)
    current.onAlbertaBoundaryWallChange(
      albertaBoundarySettings.wallEnabledByDefault,
    )
    current.onTerrainExaggerationChange(terrainSettings.defaultExaggeration)
    latest.current.setPoiClusterRadius(poiClusterSettings.defaultRadiusPixels)
  }, [resetGlobal, startSatellite])

  // Handlers for the Map global settings panel that also save the player's change.
  const saveHandlers = {
    onBasemapStyleChange: (styleId: string) => {
      controls.onBasemapStyleChange(styleId)
      updateGlobal({ basemapStyleId: styleId })
    },
    onHillshadeChange: (isEnabled: boolean) => {
      controls.onHillshadeChange(isEnabled)
      updateGlobal({ isHillshadeEnabled: isEnabled })
    },
    onAlbertaBoundaryChange: (isEnabled: boolean) => {
      controls.onAlbertaBoundaryChange(isEnabled)
      updateGlobal({ isAlbertaBoundaryEnabled: isEnabled })
    },
    onAlbertaBoundaryWallChange: (isEnabled: boolean) => {
      controls.onAlbertaBoundaryWallChange(isEnabled)
      updateGlobal({ isAlbertaBoundaryWallEnabled: isEnabled })
    },
    onTerrainExaggerationChange: (exaggeration: number) => {
      controls.onTerrainExaggerationChange(exaggeration)
      updateGlobal({ terrainExaggeration: exaggeration })
    },
    onPoiClusterRadiusChange: (radius: number) => {
      setPoiClusterRadius(radius)
      updateGlobal({ poiClusterRadius: radius })
    },
  }

  return { applySaved, resetGlobalSettings, saveHandlers }
}
