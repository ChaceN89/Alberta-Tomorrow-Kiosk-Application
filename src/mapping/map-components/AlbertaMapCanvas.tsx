/**
  File: AlbertaMapCanvas.tsx | Author: Chace Nielson
  Date Created: Nov 8, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Render the MapLibre canvas, POI layer, and map overlays.

  Usage:
  - Composed by AlbertaMap inside the map controls context.

  Notes:
  - Map state and interactions are supplied by the AlbertaMap coordinator.
 */

// React
import type { ReactNode, RefObject } from 'react'

// Map library
import { Map } from 'react-map-gl/maplibre'
import type { MapRef } from 'react-map-gl/maplibre'
import type { StyleSpecification } from 'maplibre-gl'
import * as maplibregl from 'maplibre-gl'
import type { Map as MapLibreMap } from 'maplibre-gl'
// Bundled worker URL for Vite.
import mapWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

// Application code
import type { MapPoi } from '../components/MapPoiMarker' // Map POI data.
// Individual markers or clusters.
import type { PoiRenderGroup } from '../map-functions/clusterMapPois'
import { MapOverlayLayer, type MapOverlayLayerProps } from './MapOverlayLayer'
import { StudyAreaEdge } from '../study-areas/StudyAreaEdge'
import { MapPoiLayer } from './MapPoiLayer'
import { FlyoverPoiLayer } from '../flyover/components/FlyoverPoiLayer'
import { FlightPlaneLayer } from '../flyover/components/FlightPlaneLayer'
import { mapLoadingSettings } from '@/mapping/map-settings/globalMapSettings'
import type { FlightState } from '../flyover/types'
import type { StudyAreaBounds } from '../study-areas/types'

// Styles
import 'maplibre-gl/dist/maplibre-gl.css'

maplibregl.setWorkerUrl(mapWorkerUrl)

type InitialMapView = {
  longitude: number
  latitude: number
  zoom: number
  pitch: number
  bearing: number
}

type AlbertaMapCanvasProps = MapOverlayLayerProps & {
  mapInstance: MapLibreMap | null
  pois: readonly MapPoi[]
  ariaLabel: string
  isInteractive: boolean
  isFlyoverExiting: boolean
  onAircraftReady: () => void
  onAircraftError: (error: unknown) => void
  moduleId?: string
  initialMapView: InitialMapView
  mapStyle: string | StyleSpecification
  minZoom: number
  maxZoom: number
  maxBounds?: StudyAreaBounds
  areaEdgeBounds?: StudyAreaBounds // Drawn as a line on the map.
  mapContent?: ReactNode // Rendered inside the map, including while the plane flies.
  mapInteractiveContent?: ReactNode // Rendered inside the map only while the plane is not flying.
  mapRefCallback: (map: MapRef | null) => void
  onMapLoad: (map: MapLibreMap) => void
  onMapError: (error: unknown) => void
  groups: readonly PoiRenderGroup[]
  infoPoiId: string | null
  flightPositionRef: RefObject<FlightState | null>
  getFlightElevation: () => number | null
  isPreparingFlyover: boolean
  onPoiActivate: (poi: MapPoi, origin?: Element | null) => void
  onClusterActivate: (
    coordinates: [number, number],
    expansionZoom: number,
  ) => void
  children?: ReactNode
}

export function AlbertaMapCanvas({
  ariaLabel,
  isInteractive,
  isFlyoverExiting,
  onAircraftReady,
  onAircraftError,
  moduleId,
  initialMapView,
  mapStyle,
  minZoom,
  maxZoom,
  maxBounds,
  areaEdgeBounds,
  mapContent,
  mapInteractiveContent,
  mapRefCallback,
  onMapLoad,
  onMapError,
  groups,
  infoPoiId,
  flightPositionRef,
  getFlightElevation,
  isPreparingFlyover,
  pois,
  onPoiActivate,
  onClusterActivate,
  mapInstance,
  ...overlayProps
}: AlbertaMapCanvasProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      data-module-id={moduleId}
      data-performance-map
      data-performance-map-mode={
        overlayProps.isFlyoverActive ? 'Flight' : 'Map'
      }
      className="absolute inset-0"
    >
      <Map
        ref={mapRefCallback}
        mapLib={maplibregl}
        initialViewState={initialMapView}
        mapStyle={mapStyle}
        minZoom={minZoom}
        maxZoom={maxZoom}
        maxBounds={
          maxBounds && [
            maxBounds[0][0],
            maxBounds[0][1],
            maxBounds[1][0],
            maxBounds[1][1],
          ]
        }
        maxTileCacheSize={mapLoadingSettings.tileCacheMaxSize}
        maxTileCacheZoomLevels={mapLoadingSettings.tileCacheZoomLevels}
        cancelPendingTileRequestsWhileZooming={false}
        scrollZoom={isInteractive && !overlayProps.isFlyoverActive}
        boxZoom={isInteractive && !overlayProps.isFlyoverActive}
        dragRotate={isInteractive && !overlayProps.isFlyoverActive}
        dragPan={isInteractive && !overlayProps.isFlyoverActive}
        keyboard={isInteractive && !overlayProps.isFlyoverActive}
        doubleClickZoom={isInteractive && !overlayProps.isFlyoverActive}
        touchZoomRotate={isInteractive && !overlayProps.isFlyoverActive}
        touchPitch={isInteractive && !overlayProps.isFlyoverActive}
        attributionControl={false}
        style={{ width: '100%', height: '100%' }}
        onLoad={(event) => {
          onMapLoad(event.target)
          event.target.on('render', () => {
            if (document.querySelector('[data-performance-counter]')) {
              window.dispatchEvent(new Event('alberta:map-render'))
            }
          })
        }}
        onError={(event) => onMapError(event.error)}
      >
        {/* <AttributionControl
          position="top-right"
          compact
          // customAttribution='<a href="https://maplibre.org/" target="_blank" rel="noopener">MapLibre</a>'
        /> */}
        <StudyAreaEdge
          bounds={areaEdgeBounds}
          showWall={overlayProps.isFlyoverActive}
        />
        {mapContent}
        {!overlayProps.isFlyoverActive && mapInteractiveContent}
        {overlayProps.isFlyoverActive ? (
          <FlyoverPoiLayer
            isExiting={isFlyoverExiting}
            pois={pois}
            activePoiId={overlayProps.activePoiId}
            infoPoiId={infoPoiId}
            flightPositionRef={flightPositionRef}
            getFlightElevation={getFlightElevation}
            onPoiActivate={onPoiActivate}
          />
        ) : (
          <MapPoiLayer
            groups={groups}
            activePoiId={overlayProps.activePoiId}
            infoPoiId={infoPoiId}
            onPoiActivate={onPoiActivate}
            onClusterActivate={onClusterActivate}
            isPreparingFlyover={isPreparingFlyover}
          />
        )}
      </Map>
      {overlayProps.isFlyoverActive && (
        <FlightPlaneLayer
          visualRef={overlayProps.visualRef}
          onReady={onAircraftReady}
          onError={onAircraftError}
        />
      )}
      <MapOverlayLayer
        isInteractive={isInteractive}
        mapInstance={mapInstance}
        {...overlayProps}
        infoPoiId={infoPoiId}
        flightPositionRef={flightPositionRef}
      />
    </div>
  )
}
