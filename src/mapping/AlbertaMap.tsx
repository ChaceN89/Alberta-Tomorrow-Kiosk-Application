/**
  File: AlbertaMap.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Coordinate map state, POI navigation, and the map-specific helper layers.

  Usage:
  - Used by default and module-specific explore views.
  - The parent must provide a positioned container with a defined height.

  Notes:
  - Focused map behavior and rendering live in map-components/.
 */

// React
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { ReactNode } from 'react'

// Application code
import { isFlightShortcutIgnored } from './flyover/utils/flightKeyboard'

// Map library
import type { MapRef } from 'react-map-gl/maplibre'
import type { Map as MapLibreMap } from 'maplibre-gl'

// Application code
import { MapControlsContext } from './components/MapControlsContext'
import { isBasePoiId } from '@/mapping/POIs/BasePOIList'
import { useAlbertaDiscoveries } from '@/save-data/alberta-discoveries/useAlbertaDiscoveries'
import { useJournal } from '@/journal/context/useJournal'
import {
  mapCameraSettings,
  mapLoadingSettings,
  poiClusterSettings,
} from '@/mapping/map-settings/globalMapSettings'
import { useMapInfoPanel } from '@/module-tools/map-info-panel/hooks/useMapInfoPanel'
import { getMovementBounds } from './study-areas/studyAreaBounds'
import { useAreaMaxBounds } from './study-areas/useAreaMaxBounds'
import { useMapSettings } from '@/save-data/map-settings'
import { useGlobalMapSettingsSync } from './map-functions/useGlobalMapSettingsSync'
import { useAlbertaMapController } from './map-functions/useAlbertaMapController'
import type { ModuleMapStartup } from '@/modules/types'
import type { ObjectiveGuide } from '@/objectives'
import type { StudyAreaBounds } from './study-areas/types'
import type { MapPoi } from './components/MapPoiMarker'
import { AlbertaMapCanvas } from './map-components/AlbertaMapCanvas'
import { getMapInfoPanelCameraOffset } from './map-components/mapInfoPanelCameraOffset'
import { useMapAttributionCollapse } from './map-components/useMapAttributionCollapse'
import { useMapPoiData } from './map-components/useMapPoiData'
import { useMapViewActions } from './map-components/useMapViewActions'
import { useMapViewport } from './map-components/useMapViewport'
import { useFlyoverPoiVisits } from './flyover/hooks/useFlyoverPoiVisits'
import { usePlaneLaunchShortcut } from './flyover/hooks/usePlaneLaunchShortcut'
import { getNextFlightPoi } from './flyover/utils/flightPoiNavigation'
import { useMapStartup } from './map-components/useMapStartup'
import { MapLoadingScreen } from './components/MapLoadingScreen'
import { loadFlightPlaneOverlay } from './flyover/utils/preloadFlightPlane'
import { secondsToMilliseconds } from './map-functions/mapAnimationFunctions'

// AlbertaMap component coordinates map state, POI navigation, and helper layers.
type AlbertaMapProps = {
  ariaLabel: string // Accessible label for the map container
  moduleId?: string // Optional module identifier for the map context
  objectiveGuide?: ObjectiveGuide | null
  modulePois?: readonly MapPoi[] // POIs specific to the module
  defaultPoisVisible?: boolean // Whether default POIs are visible
  modulePoisVisible?: boolean // Whether module-specific POIs are visible
  moduleEntriesVisible?: boolean // Whether expedition starting points are visible
  moduleStartup?: ModuleMapStartup // Startup configuration for the active study area
  studyAreaId?: string // Switching areas re-runs the map's experience change and startup.
  studyAreaBounds?: StudyAreaBounds // Drawn as the area's edge; the camera and plane roam a little past it.
  isPlaneAvailable?: boolean // False disables the plane in the active study area.
  startFlyover?: boolean // One-time base-map launch requested by navigation.
  mapContent?: ReactNode // Rendered inside the map always, such as layers and 3D objects.
  mapInteractiveContent?: ReactNode // Rendered inside the map except while flying, such as hotspots.
  children?: ReactNode
}

const EMPTY_MODULE_POIS: readonly MapPoi[] = []

// main component for the albeta map
export function AlbertaMap(props: AlbertaMapProps) {
  const [attempt, setAttempt] = useState(0)
  return (
    <AlbertaMapScene
      key={attempt}
      {...props}
      onRetry={() => setAttempt((current) => current + 1)}
    />
  )
}

function AlbertaMapScene({
  ariaLabel,
  moduleId,
  objectiveGuide,
  modulePois = EMPTY_MODULE_POIS,
  defaultPoisVisible = true,
  modulePoisVisible = true,
  moduleEntriesVisible = !moduleId,
  moduleStartup,
  studyAreaId = '',
  studyAreaBounds,
  isPlaneAvailable = true,
  startFlyover = false,
  mapContent,
  mapInteractiveContent,
  children,
  onRetry,
}: AlbertaMapProps & { onRetry: () => void }) {
  const { updateArea } = useMapSettings()
  const [isInteractive, setIsInteractive] = useState(false)
  const [isAircraftReady, setIsAircraftReady] = useState(false)
  // State for the currently active POI on the map
  const [activePoiId, setActivePoiId] = useState<string | null>(null)
  const isExplicitPoiNavigation = useRef(false)

  // use state for the map info panell popout
  const {
    isOpen: isInfoPanelOpen,
    poiId: infoPoiId,
    openPanel,
    closePanel,
    updatePanel,
  } = useMapInfoPanel()

  // Alberta map controller for managing map state, flyover, and map instance references
  const movementBounds = useMemo(
    () => getMovementBounds(studyAreaBounds),
    [studyAreaBounds],
  )

  const {
    controls,
    flyover,
    mapRef,
    mapInstance,
    initialMapView,
    mapStyle,
    minZoom,
    maxZoom,
    onMapLoad,
    onMapAvailable,
    onMapError,
    resetMapSettings,
    prepareExperience,
    resetInitialSpawn,
  } = useAlbertaMapController(
    moduleStartup?.startSatellite,
    !moduleId,
    !isInteractive,
    movementBounds,
  )

  const cameraBounds = useAreaMaxBounds(
    mapInstance,
    `${moduleId ?? 'base'}:${studyAreaId}`,
    studyAreaBounds,
  )

  // state for if the map viewport is currently being controlled by the flyover
  const mapViewport = useMapViewport(mapInstance, controls.isFlyoverEnabled)

  // use map POI data hook to manage visible POIs and clustering
  const poiData = useMapPoiData({
    isFlyoverActive: flyover.phase !== 'off',
    modulePois,
    defaultPoisVisible,
    modulePoisVisible,
    moduleEntriesVisible,
    mapInstance,
    hasMapError: controls.hasMapError,
    mapViewport: mapViewport.mapViewport,
  })

  const globalSettings = useGlobalMapSettingsSync({
    controls,
    setPoiClusterRadius: poiData.setPoiClusterRadius,
    startSatellite: moduleStartup?.startSatellite,
  })

  const infoPoi = poiData.visiblePois.find((poi) => poi.id === infoPoiId)
  const { isOpen: isJournalOpen } = useJournal()
  const { onSetFlyoverPaused } = controls
  useEffect(() => {
    if (isJournalOpen && flyover.phase === 'flying' && !flyover.isPaused)
      onSetFlyoverPaused(true)
  }, [isJournalOpen, flyover.phase, flyover.isPaused, onSetFlyoverPaused])

  const { recordVisit } = useAlbertaDiscoveries()
  const visitPoiId = infoPoi?.id
  useEffect(() => {
    if (isInfoPanelOpen && visitPoiId && isBasePoiId(visitPoiId))
      recordVisit(visitPoiId)
  }, [isInfoPanelOpen, visitPoiId, recordVisit])
  useEffect(() => {
    if (!infoPoi) return
    updatePanel({
      poiId: infoPoi.id,
      title: infoPoi.title,
      content: infoPoi.info,
      isComplete: infoPoi.isModulePoi && infoPoi.isComplete,
    })
  }, [infoPoi, updatePanel])

  // Map view actions for handling map resets and flyover controls
  const { onResetMapView, isResettingMap, isPreparingFlyover } =
    useMapViewActions({
      experienceKey: `${moduleId ?? 'base'}:${studyAreaId}`,
      moduleStartup,
      mapRef,
      initialMapView,
      isMapReady: controls.isMapReady && isInteractive,
      isStyleLoading: controls.isStyleLoading,
      isTerrainTransitioning: controls.isTerrainTransitioning,
      flyoverPhase: flyover.phase,
      onStartFlyover: controls.onStartFlyover,
      onToggleFlyover: controls.onToggleFlyover,
      onMapError,
      onResetComplete: resetInitialSpawn,
      onExperienceChange: () => {
        closePanel({ restoreFocus: false })
        setActivePoiId(null)
        isExplicitPoiNavigation.current = false
        autoLaunchHasRun.current = false
        flyover.clearPoiFocus()
        poiData.resetPoiSettings()
      },
      onPrepareExperience: async () => {
        const isReady = await prepareExperience()
        if (isReady) await globalSettings.applySaved()
        return isReady
      },
      onResetMapSettings: async () => {
        closePanel({ restoreFocus: false })
        setActivePoiId(null)
        poiData.resetPoiSettings()
        const isReset = await resetMapSettings()
        if (isReset) await globalSettings.applySaved()
        return isReset
      },
    })

  const startup = useMapStartup({
    onReady: () => setIsInteractive(true),
    map: mapInstance,
    isSetupReady:
      controls.isMapReady &&
      !controls.isStyleLoading &&
      !controls.isTerrainTransitioning,
    isCameraReady:
      (!isInteractive || !isResettingMap) && flyover.phase === 'off',
    isPoiDataReady: poiData.isPoiDataReady,
    needsAircraft: startFlyover || moduleStartup?.startFlyover === true,
    isAircraftReady,
    isBoundaryEnabled: controls.isAlbertaBoundaryEnabled,
    isWallEnabled: controls.isAlbertaBoundaryWallEnabled,
  })
  const { fail: failStartup } = startup
  useEffect(() => {
    if (!startFlyover && !moduleStartup?.startFlyover) return
    let active = true
    void Promise.all([
      loadFlightPlaneOverlay(),
      import('./flyover/utils/planeModel').then((module) =>
        module.loadFlightPlane(),
      ),
    ]).then(
      () => {
        if (active) setIsAircraftReady(true)
      },
      (error: unknown) => {
        if (active) failStartup(error)
      },
    )
    return () => {
      active = false
    }
  }, [startFlyover, moduleStartup?.startFlyover, failStartup])
  useEffect(() => {
    if (controls.hasMapError && !isInteractive)
      failStartup(new Error('The map reported an error during startup.'))
  }, [controls.hasMapError, isInteractive, failStartup])

  useFlyoverPoiVisits({
    pois: poiData.visiblePois,
    phase: flyover.phase,
    isPaused: flyover.isPaused,
    isBlocked:
      !isInteractive ||
      isJournalOpen ||
      isResettingMap ||
      isPreparingFlyover ||
      controls.isStyleLoading,
    isPanelOpen: isInfoPanelOpen,
    flightPositionRef: flyover.positionRef,
    getFlightElevation: flyover.getFlightElevation,
    onEnter: (poi, coordinates) => {
      isExplicitPoiNavigation.current = false
      flyover.pauseAtPosition(coordinates, poi.coordinates, poi.flyoverPoiFov)
      setActivePoiId(poi.id)
      poi.onActivate?.()
      openPanel({
        poiId: poi.id,
        title: poi.title,
        content: poi.info,
        isComplete: poi.isModulePoi && poi.isComplete,
      })
    },
    onResume: (visitedPoiId) => {
      if (!isExplicitPoiNavigation.current) {
        const next = getNextFlightPoi(poiData.visiblePois, visitedPoiId)
        if (next) setActivePoiId(next.id)
      }
      flyover.resumeFromPoi()
    },
  })

  const { clearPoiFocus } = flyover
  useEffect(() => {
    if (!isInfoPanelOpen) clearPoiFocus()
  }, [isInfoPanelOpen, clearPoiFocus])

  useEffect(() => {
    if (!isInfoPanelOpen || flyover.phase !== 'flying') return
    const resumeFromPoi = (event: KeyboardEvent) => {
      if (event.code !== 'KeyP' || isFlightShortcutIgnored(event)) return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (!event.repeat) closePanel({ restoreFocus: false })
    }
    window.addEventListener('keydown', resumeFromPoi, true)
    return () => window.removeEventListener('keydown', resumeFromPoi, true)
  }, [isInfoPanelOpen, flyover.phase, closePanel])

  const launchPlane = () => {
    closePanel({ restoreFocus: false })
    controls.onStartFlyover(false)
  }
  const autoLaunchHasRun = useRef(false)
  const autoLaunchPlane = useEffectEvent(launchPlane)
  useEffect(() => {
    if (
      !startFlyover ||
      !isInteractive ||
      moduleId ||
      autoLaunchHasRun.current ||
      !controls.isMapReady ||
      controls.isStyleLoading ||
      controls.isTerrainTransitioning ||
      isResettingMap ||
      isPreparingFlyover ||
      flyover.phase !== 'off'
    )
      return
    autoLaunchHasRun.current = true
    autoLaunchPlane()
  }, [
    startFlyover,
    isInteractive,
    moduleId,
    controls.isMapReady,
    controls.isStyleLoading,
    controls.isTerrainTransitioning,
    isResettingMap,
    isPreparingFlyover,
    flyover.phase,
  ])
  usePlaneLaunchShortcut({
    isEnabled:
      isPlaneAvailable &&
      isInteractive &&
      controls.isMapReady &&
      !controls.isStyleLoading &&
      !controls.isTerrainTransitioning &&
      !isResettingMap &&
      !isPreparingFlyover &&
      flyover.phase === 'off',
    onLaunch: launchPlane,
  })

  // Collapse map attribution when appropriate
  useMapAttributionCollapse(mapInstance)

  const mapRefCallback = useCallback(
    (map: MapRef | null) => {
      mapRef.current = map
      onMapAvailable(map?.getMap() ?? null)
    },
    [mapRef, onMapAvailable],
  )

  const visibleActivePoiId = poiData.selectablePois.some(
    (poi) => poi.id === activePoiId,
  )
    ? activePoiId
    : (poiData.selectablePois[0]?.id ?? null)

  const navigateToPoi = (poi: MapPoi, origin?: Element | null) => {
    if (!isInteractive || isResettingMap || isPreparingFlyover) return
    if (poi.isModuleEntry && !controls.isFlyoverEnabled) {
      isExplicitPoiNavigation.current = true
      setActivePoiId(poi.id)
      launchPlane()
      return
    }
    if (controls.isFlyoverEnabled) {
      isExplicitPoiNavigation.current = true
      setActivePoiId(poi.id)
      closePanel({ restoreFocus: false })
      controls.onFlyoverTravelTo(poi.coordinates)
      return
    }

    setActivePoiId(poi.id)
    const navigateCamera = (offset: [number, number]) => {
      if (isBasePoiId(poi.id)) {
        controls.onNavigateToPoi(poi.id, offset)
      } else {
        mapRef.current?.flyTo({
          center: poi.coordinates,
          zoom: 12,
          pitch: controls.isTerrainEnabled ? 50 : 0,
          duration: secondsToMilliseconds(
            mapCameraSettings.poiNavigationDurationSeconds,
          ),
          offset,
        })
      }
      poi.onActivate?.()
    }

    if (poi.info) {
      openPanel(
        {
          poiId: poi.id,
          title: poi.title,
          content: poi.info,
          isComplete: poi.isModulePoi && poi.isComplete,
        },
        { origin },
      )
      window.requestAnimationFrame(() => {
        const map = mapRef.current?.getMap()
        navigateCamera(
          map ? getMapInfoPanelCameraOffset(map.getContainer()) : [0, 0],
        )
      })
    } else {
      closePanel({ restoreFocus: false })
      navigateCamera([0, 0])
    }
  }

  const zoomToPoiCluster = (
    coordinates: [number, number],
    expansionZoom: number,
  ) => {
    if (!isInteractive || isResettingMap || isPreparingFlyover) return
    if (controls.isFlyoverEnabled) {
      controls.onFlyoverTravelTo(coordinates)
      return
    }

    const map = mapRef.current?.getMap()
    if (!map) return

    map.easeTo({
      center: coordinates,
      zoom: Math.min(maxZoom, expansionZoom + poiClusterSettings.zoomOvershoot),
      duration: secondsToMilliseconds(poiClusterSettings.zoomDurationSeconds),
    })
  }

  // Remember the player's POI choices for this study area.
  const saveArea = (patch: Parameters<typeof updateArea>[2]) =>
    updateArea(moduleId ?? 'base', studyAreaId, patch)

  const mapControls = {
    ...controls,
    isPreparingFlyover,
    isPlaneAvailable,
    isMapReady:
      controls.isMapReady &&
      isInteractive &&
      !isResettingMap &&
      !isPreparingFlyover,
    isFlyoverPaused: flyover.isPaused,
    onResetMapView,
    isResettingMap,
    onToggleFlyover: () => {
      if (controls.isFlyoverEnabled) {
        controls.onToggleFlyover()
      } else {
        launchPlane()
      }
    },
    onStartFlyover: (pauseAfterEntry: boolean) =>
      controls.onStartFlyover(pauseAfterEntry),
    defaultPoisVisible: poiData.areDefaultPoisVisible,
    modulePoisVisible: poiData.areModulePoisVisible,
    moduleEntriesVisible: poiData.areModuleEntriesVisible,
    onModuleEntriesChange: (isVisible: boolean) => {
      poiData.setAreModuleEntriesVisible(isVisible)
      saveArea({ moduleEntriesVisible: isVisible })
    },
    hasModulePois: modulePois.length > 0,
    poiClusterRadius: poiData.poiClusterRadius,
    onDefaultPoisChange: (isVisible: boolean) => {
      poiData.setAreDefaultPoisVisible(isVisible)
      saveArea({ defaultPoisVisible: isVisible })
    },
    onModulePoisChange: (isVisible: boolean) => {
      poiData.setAreModulePoisVisible(isVisible)
      saveArea({ modulePoisVisible: isVisible })
    },
    ...globalSettings.saveHandlers,
    onResetGlobalSettings: () => void globalSettings.resetGlobalSettings(),
  }

  const handleMapLoad = (map: MapLibreMap) => {
    mapViewport.updateMapViewport(map)
    onMapLoad(map)
  }

  return (
    <MapControlsContext.Provider value={mapControls}>
      <div
        className={`absolute inset-0 transition-opacity motion-reduce:transition-none ${startup.isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transitionDuration: `${mapLoadingSettings.revealDurationSeconds}s`,
        }}
        inert={!isInteractive}
        aria-hidden={!isInteractive}
      >
        <AlbertaMapCanvas
          isInteractive={
            isInteractive && !isResettingMap && !isPreparingFlyover
          }
          onAircraftReady={() => setIsAircraftReady(true)}
          onAircraftError={failStartup}
          ariaLabel={ariaLabel}
          moduleId={moduleId}
          objectiveGuide={objectiveGuide}
          initialMapView={initialMapView}
          mapStyle={mapStyle}
          mapInstance={mapInstance}
          minZoom={minZoom}
          maxZoom={maxZoom}
          maxBounds={controls.isFlyoverEnabled ? undefined : cameraBounds}
          areaEdgeBounds={studyAreaBounds}
          mapContent={mapContent}
          mapInteractiveContent={mapInteractiveContent}
          mapRefCallback={mapRefCallback}
          onMapLoad={handleMapLoad}
          onMapError={onMapError}
          groups={poiData.poiGroups}
          infoPoiId={infoPoiId}
          flightPositionRef={flyover.positionRef}
          getFlightElevation={flyover.getFlightElevation}
          onPoiActivate={navigateToPoi}
          onClusterActivate={zoomToPoiCluster}
          pois={poiData.visiblePois}
          selectorPois={poiData.selectablePois}
          activePoiId={visibleActivePoiId}
          onPoiSelect={(poi) => {
            if (poi.isModuleEntry && !controls.isFlyoverEnabled) {
              isExplicitPoiNavigation.current = true
              setActivePoiId(poi.id)
              return
            }
            navigateToPoi(poi)
          }}
          onPoiLocate={navigateToPoi}
          isFlyoverActive={flyover.phase !== 'off'}
          isFlightControlReady={flyover.phase === 'flying'}
          isFlyoverExiting={flyover.phase === 'exiting'}
          isPreparingFlyover={isPreparingFlyover}
          isFreeLooking={flyover.isFreeLooking}
          altitudeMeters={flyover.altitudeMeters}
          speedMetersPerSecond={flyover.speedMetersPerSecond}
          latitude={
            mapViewport.mapViewport?.center[1] ?? initialMapView.latitude
          }
          longitude={
            mapViewport.mapViewport?.center[0] ?? initialMapView.longitude
          }
          visualRef={flyover.visualRef}
        >
          {children}
        </AlbertaMapCanvas>
      </div>
      {startup.isLoadingScreenVisible && (
        <MapLoadingScreen
          hasError={startup.state === 'error'}
          isRevealing={startup.state === 'revealing'}
          onRetry={onRetry}
        />
      )}
    </MapControlsContext.Provider>
  )
}
