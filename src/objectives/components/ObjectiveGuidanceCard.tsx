/**
  File: ObjectiveGuidanceCard.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show the current objective and, when useful, a direction or action.

  Usage:
  - Rendered above the Alberta map in flight and normal map modes.

  Notes:
  - Non-geographic objectives show an instruction action instead of a false bearing.
 */

// React
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CompassArrowIcon } from '@/components/icons/CompassArrowIcon'
import type { ObjectiveGuide } from '@/objectives'
import { useStudyAreaContext } from '@/mapping/study-areas/StudyAreaContext'
import type { FlightState } from '@/mapping/flyover/types'
import {
  getBearingDegrees,
  getDistanceMeters,
  shortestAngleDelta,
} from '@/mapping/flyover/utils/flightMath'
import {
  loadObjectiveGuidePosition,
  saveObjectiveGuidePosition,
} from '@/save-data/objective-guide-position/objectiveGuidePositionStorage'
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'
import { ObjectiveGuideSummary } from './ObjectiveGuideSummary'
import { ObjectiveMarker } from './ObjectiveMarker'

type Direction = 'ahead' | 'left' | 'right' | 'behind'
const MARKER_SIZE = 48
const MARKER_MARGIN = 16

type ObjectiveGuidanceCardProps = {
  guide: ObjectiveGuide
  isVisible: boolean
  isFlying: boolean
  flightPositionRef: RefObject<FlightState | null>
}

function getDirection(delta: number): Direction {
  if (Math.abs(delta) >= 160) return 'behind'
  if (Math.abs(delta) <= 10) return 'ahead'
  return delta < 0 ? 'left' : 'right'
}

export function ObjectiveGuidanceCard({
  guide,
  isVisible,
  isFlying,
  flightPositionRef,
}: ObjectiveGuidanceCardProps) {
  const { t, i18n } = useTranslation('mapping')
  const { t: tGlobal } = useTranslation('global')
  const { activeArea } = useStudyAreaContext()
  const areObjectivesVisible = useObjectivesVisible()
  const arrowRef = useRef<HTMLDivElement>(null)
  const [reading, setReading] = useState<{
    distance: number
    direction: Direction
  } | null>(null)
  const [isOpen, setIsOpen] = useState(true)
  const [markerPosition, setMarkerPosition] = useState(() =>
    loadObjectiveGuidePosition('map'),
  )
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }))
  const markerDragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
  } | null>(null)
  const markerDraggedRef = useRef(false)
  const autoCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const target = guide.mapTarget
  const isTargetInActiveArea =
    Boolean(target) &&
    (!target?.studyAreaId || target.studyAreaId === activeArea.id)
  const hasBearing = isFlying && isTargetInActiveArea

  useEffect(() => {
    if (!isVisible || !hasBearing || !target) {
      return
    }

    let frame = 0
    let lastPublishAt = -Infinity
    let lastFrameAt = performance.now()
    let angle: number | null = null
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      const flight = flightPositionRef.current
      const seconds = Math.min((now - lastFrameAt) / 1000, 0.1)
      lastFrameAt = now
      if (!flight) return

      const position: [number, number] = [flight.longitude, flight.latitude]
      const distance = getDistanceMeters(position, target.coordinates)
      const delta =
        distance < 1
          ? 0
          : shortestAngleDelta(
              flight.headingDegrees,
              getBearingDegrees(position, target.coordinates),
            )
      angle =
        angle === null || reducedMotion.matches
          ? delta
          : angle +
            shortestAngleDelta(angle, delta) * (1 - Math.exp(-10 * seconds))
      arrowRef.current?.style.setProperty('--objective-bearing', `${angle}deg`)

      if (now - lastPublishAt < 100) return
      lastPublishAt = now
      setReading({ distance, direction: getDirection(delta) })
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [flightPositionRef, hasBearing, isVisible, target])

  useEffect(() => {
    autoCloseTimerRef.current = setTimeout(() => setIsOpen(false), 5_000)
    return () => {
      if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current)
    }
  }, [guide.id])

  useEffect(() => {
    const updateViewport = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', updateViewport)
    return () => window.removeEventListener('resize', updateViewport)
  }, [])

  const markerAvailableWidth = Math.max(
    1,
    viewport.width - MARKER_SIZE - MARKER_MARGIN * 2,
  )
  const markerAvailableHeight = Math.max(
    1,
    viewport.height - MARKER_SIZE - MARKER_MARGIN * 2,
  )
  const markerPixelPosition = markerPosition
    ? {
        x: MARKER_MARGIN + markerPosition.x * markerAvailableWidth,
        y: MARKER_MARGIN + markerPosition.y * markerAvailableHeight,
      }
    : {
        x: viewport.width - MARKER_SIZE - MARKER_MARGIN,
        y: 80,
      }

  const handleMarkerPointerDown = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    if (event.button !== 0) return
    markerDraggedRef.current = false
    markerDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: markerPixelPosition.x,
      originY: markerPixelPosition.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const handleMarkerPointerMove = (
    event: ReactPointerEvent<HTMLButtonElement>,
  ) => {
    const drag = markerDragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const deltaX = event.clientX - drag.startX
    const deltaY = event.clientY - drag.startY
    if (Math.abs(deltaX) + Math.abs(deltaY) > 4) {
      markerDraggedRef.current = true
    }
    const x = Math.max(
      MARKER_MARGIN,
      Math.min(
        drag.originX + deltaX,
        viewport.width - MARKER_SIZE - MARKER_MARGIN,
      ),
    )
    const y = Math.max(
      MARKER_MARGIN,
      Math.min(
        drag.originY + deltaY,
        viewport.height - MARKER_SIZE - MARKER_MARGIN,
      ),
    )
    setMarkerPosition({
      x: (x - MARKER_MARGIN) / markerAvailableWidth,
      y: (y - MARKER_MARGIN) / markerAvailableHeight,
    })
  }
  const finishMarkerDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (markerDragRef.current?.pointerId !== event.pointerId) return
    markerDragRef.current = null
    if (markerPosition) saveObjectiveGuidePosition('map', markerPosition)
  }

  const desiredStudyAreaId = target?.studyAreaId ?? guide.studyArea?.id
  const switchArea = desiredStudyAreaId && desiredStudyAreaId !== activeArea.id
  const controlInstruction = switchArea
    ? t('objectives.openStudyAreas', {
        title:
          target?.studyAreaTitle ??
          guide.studyArea?.title ??
          desiredStudyAreaId,
      })
    : guide.controlHint === 'layers'
      ? t('objectives.openLayers')
      : guide.controlHint === 'studyAreas' && switchArea
        ? t('objectives.openStudyAreas', {
            title:
              target?.studyAreaTitle ??
              guide.studyArea?.title ??
              desiredStudyAreaId,
          })
        : guide.controlHint === 'expedition'
          ? t('objectives.openExpeditionMenu')
          : undefined

  if (!isVisible || !areObjectivesVisible) return null

  const instruction =
    controlInstruction ??
    (target && !switchArea && !hasBearing
      ? t('objectives.findTarget', { title: target.title })
      : guide.description)
  const closeGuide = () => {
    if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current)
    setIsOpen(false)
  }

  return (
    <>
      {isOpen ? (
        <ObjectiveGuideSummary
          guide={guide}
          instruction={instruction}
          className="objective-guidance objective-guidance--visible"
          onClose={closeGuide}
        />
      ) : (
        <ObjectiveMarker
          as="button"
          type="button"
          className="objective-guidance-reopen"
          style={{
            left: markerPixelPosition.x,
            top: markerPixelPosition.y,
          }}
          aria-label={tGlobal('objectiveGuide.open', { title: guide.title })}
          onPointerDown={handleMarkerPointerDown}
          onPointerMove={handleMarkerPointerMove}
          onPointerUp={finishMarkerDrag}
          onPointerCancel={finishMarkerDrag}
          onClick={() => {
            if (markerDraggedRef.current) {
              markerDraggedRef.current = false
              return
            }
            if (autoCloseTimerRef.current)
              clearTimeout(autoCloseTimerRef.current)
            setIsOpen(true)
          }}
        />
      )}
      {hasBearing && reading && target && (
        <section
          className="flight-objective-navigation"
          aria-label={t('objectives.guidanceLabel')}
          aria-live="polite"
        >
          <div className="flight-objective-navigation__dial" aria-hidden="true">
            <div ref={arrowRef} className="objective-guidance__arrow">
              <CompassArrowIcon />
            </div>
          </div>
          <div className="flight-objective-navigation__copy">
            <p className="flight-objective-navigation__reading">
              <strong>{t(`flyover.compass.${reading.direction}`)}</strong>
              <span>
                {new Intl.NumberFormat(i18n.resolvedLanguage, {
                  style: 'unit',
                  unit: reading.distance >= 1000 ? 'kilometer' : 'meter',
                  maximumFractionDigits: 0,
                }).format(
                  reading.distance >= 1000
                    ? reading.distance / 1000
                    : reading.distance,
                )}
              </span>
            </p>
            <p className="flight-objective-navigation__destination">
              {target.title}
            </p>
          </div>
        </section>
      )}
    </>
  )
}
