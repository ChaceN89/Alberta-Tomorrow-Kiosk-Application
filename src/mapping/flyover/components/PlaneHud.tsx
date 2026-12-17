/**
  File: PlaneHud.tsx | Author: Chace Nielson
  Date Created: Nov 5, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Keep map telemetry and the Alberta overview visible while flying.

  Usage:
  - Rendered by AlbertaMap for every flyover phase, including its exit transition.

  Notes:
  - Coordinates remain visible when flight altitude and speed are hidden.
 */

// Application code
import { FlyoverControlPanel } from './FlyoverControlPanel'
import { FlyoverTelemetry } from './FlyoverTelemetry'
import { FlightMiniMap } from './FlightMiniMap'

// React
import type { RefObject } from 'react'

// Application code
import type { FlightState } from '../types'
import type { MapPoi } from '../../components/MapPoiMarker'

type PlaneHudProps = {
  isActive: boolean
  isFreeLooking: boolean
  altitudeMeters: number
  speedMetersPerSecond: number
  latitude: number
  longitude: number
  pois: readonly MapPoi[]
  flightPositionRef: RefObject<FlightState | null>
}

export function PlaneHud({
  isActive,
  isFreeLooking,
  altitudeMeters,
  speedMetersPerSecond,
  latitude,
  longitude,
  pois,
  flightPositionRef,
}: PlaneHudProps) {
  return (
    <>
      {isActive && (
        <FlightMiniMap
          pois={pois}
          isVisible={isActive}
          flightPositionRef={flightPositionRef}
        />
      )}
      <FlyoverTelemetry
        isFlightActive={isActive}
        isFreeLooking={isFreeLooking}
        altitudeMeters={altitudeMeters}
        speedMetersPerSecond={speedMetersPerSecond}
        latitude={latitude}
        longitude={longitude}
      />
      <div
        className={`plane-hud ${isActive ? 'plane-hud--active' : ''}`}
        aria-hidden={!isActive}
        inert={!isActive}
      >
        <FlyoverControlPanel />
      </div>
    </>
  )
}
