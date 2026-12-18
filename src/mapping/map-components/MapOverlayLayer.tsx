/**
  File: MapOverlayLayer.tsx | Author: Chace Nielson
  Date Created: Nov 8, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Compose map selectors, flyover UI, tutorials, and caller-provided controls.

  Usage:
  - Rendered above the MapLibre canvas by AlbertaMapCanvas.

  Notes:
  - These overlays share the current map and flyover state.
 */

// React
import type { ReactNode, RefObject } from 'react'

// Application code
import { MapPoiSelector } from '../components/MapPoiSelector'
import { ObjectiveGuidanceCard } from '@/objectives/components/ObjectiveGuidanceCard'
import type { ObjectiveGuide } from '@/objectives'
import { PlaneHud } from '../flyover/components/PlaneHud'
import type { FlightState, FlightVisualState } from '../flyover/types'
import type { MapPoi } from '../components/MapPoiMarker'
import type { Map as MapLibreMap } from 'maplibre-gl'

export type MapOverlayLayerProps = {
  objectiveGuide?: ObjectiveGuide | null
  isInteractive: boolean
  selectorPois: readonly MapPoi[]
  activePoiId: string | null
  infoPoiId: string | null
  onPoiSelect: (poi: MapPoi) => void
  onPoiLocate: (poi: MapPoi) => void
  isFlyoverActive: boolean
  isFlightControlReady: boolean
  isFreeLooking: boolean
  altitudeMeters: number
  speedMetersPerSecond: number
  latitude: number
  longitude: number
  visualRef: RefObject<FlightVisualState>
  flightPositionRef: RefObject<FlightState | null>
  mapInstance?: MapLibreMap | null
  children?: ReactNode
}

export function MapOverlayLayer({
  objectiveGuide,
  isInteractive,
  selectorPois,
  activePoiId,
  infoPoiId,
  onPoiSelect,
  onPoiLocate,
  isFlyoverActive,
  isFlightControlReady,
  isFreeLooking,
  altitudeMeters,
  speedMetersPerSecond,
  latitude,
  longitude,
  flightPositionRef,
  mapInstance = null,
  children,
}: MapOverlayLayerProps) {
  return (
    <>
      <MapPoiSelector
        isInteractive={isInteractive}
        pois={selectorPois}
        activePoiId={activePoiId}
        onSelect={onPoiSelect}
        onLocate={onPoiLocate}
      />
      {objectiveGuide && (
        <ObjectiveGuidanceCard
          key={objectiveGuide.id}
          guide={objectiveGuide}
          isVisible={isInteractive && infoPoiId === null}
          isFlying={isFlyoverActive}
          flightPositionRef={flightPositionRef}
        />
      )}
      <PlaneHud
        isControlReady={isFlightControlReady}
        map={mapInstance}
        pois={selectorPois}
        flightPositionRef={flightPositionRef}
        isActive={isFlyoverActive}
        isFreeLooking={isFreeLooking}
        altitudeMeters={altitudeMeters}
        speedMetersPerSecond={speedMetersPerSecond}
        latitude={latitude}
        longitude={longitude}
      />
      {children}
    </>
  )
}
