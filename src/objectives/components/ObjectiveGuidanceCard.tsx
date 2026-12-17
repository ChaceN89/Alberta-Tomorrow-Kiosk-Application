/**
  File: ObjectiveGuidanceCard.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show the current objective and, when useful, a direction or action.

  Usage:
  - Rendered above the Alberta map in flight and normal map modes.

  Notes:
  - Non-geographic objectives show an instruction action instead of a false bearing.
 */

// React
import { useEffect, useRef, useState, type RefObject } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { CompassArrowIcon } from '@/components/icons/CompassArrowIcon'
import { CloseButton } from '@/components/shared/CloseButton'
import type { ObjectiveGuide } from '@/objectives'
import { useStudyAreaContext } from '@/mapping/study-areas/StudyAreaContext'
import type { FlightState } from '@/mapping/flyover/types'
import {
  getBearingDegrees,
  getDistanceMeters,
  shortestAngleDelta,
} from '@/mapping/flyover/utils/flightMath'

type Direction = 'ahead' | 'left' | 'right' | 'behind'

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
  const arrowRef = useRef<HTMLDivElement>(null)
  const [reading, setReading] = useState<{
    distance: number
    direction: Direction
  } | null>(null)
  const [isOpen, setIsOpen] = useState(true)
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

  if (!isVisible) return null

  if (!isOpen) {
    return (
      <button
        type="button"
        className="objective-guidance-reopen"
        aria-label={tGlobal('objectiveGuide.open', { title: guide.title })}
        onClick={() => setIsOpen(true)}
      >
        <span aria-hidden="true">!</span>
      </button>
    )
  }

  return (
    <section
      className="objective-guidance objective-guidance--visible"
      aria-label={t('objectives.guidanceLabel')}
      aria-live="polite"
    >
      <span className="objective-guidance__symbol" aria-hidden="true">
        !
      </span>
      <div className="min-w-0 flex-1">
        {guide.parentTitle && (
          <p className="objective-guidance__eyebrow">{guide.parentTitle}</p>
        )}
        <h2 className="objective-guidance__title">{guide.title}</h2>
        {guide.description && (
          <p className="objective-guidance__description">{guide.description}</p>
        )}
        {target && !switchArea && !hasBearing && (
          <p className="objective-guidance__instruction">
            {t('objectives.findTarget', { title: target.title })}
          </p>
        )}
        {controlInstruction && (
          <p className="objective-guidance__instruction">
            {controlInstruction}
          </p>
        )}
        {hasBearing && reading && (
          <p className="objective-guidance__reading">
            <strong>{t(`flyover.compass.${reading.direction}`)}</strong>
            <span>
              {new Intl.NumberFormat(i18n.resolvedLanguage, {
                style: 'unit',
                unit: reading.distance >= 1000 ? 'kilometer' : 'meter',
                maximumFractionDigits: reading.distance >= 1000 ? 1 : 0,
              }).format(
                reading.distance >= 1000
                  ? reading.distance / 1000
                  : reading.distance,
              )}
            </span>
            <span>{target?.title}</span>
          </p>
        )}
      </div>
      {hasBearing && (
        <div className="objective-guidance__dial" aria-hidden="true">
          <div ref={arrowRef} className="objective-guidance__arrow">
            <CompassArrowIcon />
          </div>
        </div>
      )}
      <div className="pointer-events-auto absolute top-1 right-1">
        <CloseButton
          label={tGlobal('objectiveGuide.close')}
          onClick={() => setIsOpen(false)}
        />
      </div>
    </section>
  )
}
