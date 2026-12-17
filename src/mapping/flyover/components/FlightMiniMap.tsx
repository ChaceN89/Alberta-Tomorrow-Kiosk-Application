/**
  File: FlightMiniMap.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show Alberta, the aircraft heading, and active map POIs while flying.

  Usage:
  - Rendered by PlaneHud in the bottom-left corner of the map.

  Notes:
  - The SVG can overflow the outline so the aircraft marker remains visible beyond Alberta.
 */

// React
import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import type { MapPoi } from '@/mapping/components/MapPoiMarker'
import { useStudyAreaContext } from '@/mapping/study-areas/StudyAreaContext'
import type { FlightState } from '../types'
import {
  FLIGHT_MINI_MAP_PATH,
  projectFlightMiniMap,
} from '../utils/flightMiniMap'

type FlightMiniMapProps = {
  pois: readonly MapPoi[]
  isVisible: boolean
  flightPositionRef: RefObject<FlightState | null>
}

export function FlightMiniMap({
  pois,
  isVisible,
  flightPositionRef,
}: FlightMiniMapProps) {
  const { t } = useTranslation('mapping')
  const { activeArea } = useStudyAreaContext()
  const positionRef = useRef<SVGGElement>(null)
  const headingRef = useRef<SVGGElement>(null)
  const bounds = activeArea.bounds
  const boundsPath = bounds
    ? `${[
        bounds[0],
        [bounds[1][0], bounds[0][1]],
        bounds[1],
        [bounds[0][0], bounds[1][1]],
        bounds[0],
      ]
        .map(([longitude, latitude], index) => {
          const point = projectFlightMiniMap(longitude, latitude)
          return `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`
        })
        .join(' ')} Z`
    : null

  useEffect(() => {
    if (!isVisible) return

    let frame = 0
    const tick = () => {
      frame = requestAnimationFrame(tick)
      const flight = flightPositionRef.current
      if (!flight) return
      const point = projectFlightMiniMap(flight.longitude, flight.latitude)
      positionRef.current?.setAttribute(
        'transform',
        `translate(${point.x} ${point.y})`,
      )
      headingRef.current?.setAttribute(
        'transform',
        `rotate(${flight.headingDegrees})`,
      )
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [flightPositionRef, isVisible])

  return (
    <section
      className={`flight-mini-map ${isVisible ? 'flight-mini-map--visible' : ''}`}
      aria-label={t('flyover.compass.miniMapLabel')}
      aria-hidden={!isVisible}
    >
      <strong className="flight-mini-map__title">Alberta</strong>
      <svg
        className="flight-mini-map__svg"
        viewBox="0 0 96 160"
        role="img"
        aria-label={t('flyover.compass.miniMapLabel')}
      >
        <path className="flight-mini-map__outline" d={FLIGHT_MINI_MAP_PATH} />
        {boundsPath && (
          <path className="flight-mini-map__study-area" d={boundsPath} />
        )}
        {pois.map((poi) => {
          const point = projectFlightMiniMap(...poi.coordinates)
          return (
            <circle
              key={poi.id}
              className="flight-mini-map__poi"
              cx={point.x}
              cy={point.y}
              r="2.5"
            >
              <title>{poi.title}</title>
            </circle>
          )
        })}
        <g ref={positionRef} className="flight-mini-map__aircraft">
          <g ref={headingRef} className="flight-mini-map__heading">
            <path d="M0 -12 6 1 0 -2 -6 1Z" />
          </g>
          <circle className="flight-mini-map__position" r="3.5" />
        </g>
      </svg>
    </section>
  )
}
