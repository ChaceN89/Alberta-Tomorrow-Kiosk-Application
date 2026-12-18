/**
  File: GlobalObjectiveGuide.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Show the active module's objective guidance on non-map expedition pages.

  Usage:
  - Mounted once in the global overlay layer.

  Notes:
  - Overview uses its checklist and explore uses its map guidance card.
  - Activity, quiz, and fieldwork routes share this compact objective popup.
 */

// React
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { useLocation } from 'react-router-dom'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import type { ModuleDestination } from '@/modules/destination'
import { visibleModules } from '@/modules/registry'
import type { LearningModule } from '@/modules/types'
import {
  loadObjectiveGuidePosition,
  saveObjectiveGuidePosition,
} from '@/save-data/objective-guide-position/objectiveGuidePositionStorage'
import { useModuleObjectiveGuide } from '../useModuleObjectiveGuide'
import { useObjectivesVisible } from '@/save-data/objective-preferences/useObjectivesVisible'

type RouteObjectiveContext = {
  module: LearningModule
  destination: ModuleDestination
  key: string
}

const MARKER_SIZE = 48
const MARKER_MARGIN = 16
const MARKER_DEFAULT_TOP = 80

function getRouteObjectiveContext(
  pathname: string,
): RouteObjectiveContext | null {
  const match = pathname.match(
    /^\/expeditions\/([^/]+)\/(activity|quizzes(?:\/[^/]+)?|field-work(?:\/[^/]+)?)/,
  )
  if (!match) return null

  const moduleId = decodeURIComponent(match[1])
  const module = visibleModules.find((entry) => entry.id === moduleId)
  if (!module) return null

  const route = match[2]
  const quizId =
    route === 'quizzes'
      ? module.quizzes?.[0]?.id
      : route.startsWith('quizzes/')
        ? decodeURIComponent(route.slice('quizzes/'.length))
        : undefined
  const fieldworkId =
    route === 'field-work'
      ? module.fieldwork?.[0]?.id
      : route.startsWith('field-work/')
        ? decodeURIComponent(route.slice('field-work/'.length))
        : undefined
  const destination =
    route === 'activity'
      ? ({ type: 'activity' } as const)
      : quizId
        ? ({ type: 'quiz', quizId } as const)
        : fieldworkId
          ? ({ type: 'fieldwork', fieldworkId } as const)
          : null

  if (!destination) return null

  return { module, destination, key: pathname }
}

function ObjectiveGuidePopup({
  destination,
  guide,
}: {
  destination: ModuleDestination
  guide: NonNullable<ReturnType<typeof useModuleObjectiveGuide>>
}) {
  const { t } = useTranslation('global')
  const [isOpen, setIsOpen] = useState(true)
  const [markerPosition, setMarkerPosition] = useState(() =>
    loadObjectiveGuidePosition('app'),
  )
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }))
  const autoCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const markerDragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
  } | null>(null)
  const markerDraggedRef = useRef(false)

  useEffect(() => {
    autoCloseTimerRef.current = setTimeout(() => setIsOpen(false), 5_000)
    return () => {
      if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current)
    }
  }, [])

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
        y: MARKER_DEFAULT_TOP,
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
    if (markerPosition) saveObjectiveGuidePosition('app', markerPosition)
  }

  const destinationLabel =
    destination.type === 'quiz'
      ? t('sections.quizzes')
      : destination.type === 'fieldwork'
        ? t('sections.fieldwork')
        : t('sections.activity')

  return isOpen ? (
    <div className="pointer-events-auto fixed top-20 right-4 z-(--z-content-popover) w-md max-w-[calc(100vw-2rem)]">
      <aside
        aria-labelledby="global-objective-guide-title"
        className="panel relative space-y-3 rounded-2xl border-line bg-surface/95 p-4 shadow-xl backdrop-blur"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className="grid size-8 shrink-0 place-items-center rounded-full bg-focus font-bold text-surface"
              aria-hidden="true"
            >
              !
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-wide text-pine uppercase">
                {t('objectiveGuide.current')}
              </p>
              <h2 id="global-objective-guide-title" className="text-lg">
                {guide.title}
              </h2>
            </div>
          </div>
        </div>
        <div className="absolute top-1 right-1">
          <CloseButton
            label={t('objectiveGuide.close')}
            onClick={() => {
              if (autoCloseTimerRef.current)
                clearTimeout(autoCloseTimerRef.current)
              setIsOpen(false)
            }}
          />
        </div>
        {guide.parentTitle && (
          <p className="text-sm font-semibold text-pine">{guide.parentTitle}</p>
        )}
        {guide.description && (
          <p className="text-sm text-muted">{guide.description}</p>
        )}
        <p className="text-sm font-medium text-ink">
          {guide.isDestinationActive
            ? t('objectiveGuide.exploreHere', { section: destinationLabel })
            : t('objectiveGuide.nextDestination')}
        </p>
      </aside>
    </div>
  ) : (
    <button
      type="button"
      className="pointer-events-auto fixed z-(calc(var(--z-content-popover)-1)) flex size-12 cursor-pointer touch-none items-center justify-center rounded-full border-2 border-surface bg-focus text-xl font-bold text-surface shadow-lg hover:brightness-110 active:cursor-grabbing"
      style={{
        left: markerPixelPosition.x,
        top: markerPixelPosition.y,
      }}
      aria-label={t('objectiveGuide.open', { title: guide.title })}
      aria-expanded={false}
      onPointerDown={handleMarkerPointerDown}
      onPointerMove={handleMarkerPointerMove}
      onPointerUp={finishMarkerDrag}
      onPointerCancel={finishMarkerDrag}
      onClick={() => {
        if (markerDraggedRef.current) {
          markerDraggedRef.current = false
          return
        }
        if (autoCloseTimerRef.current) clearTimeout(autoCloseTimerRef.current)
        setIsOpen(true)
      }}
    >
      <span aria-hidden="true">!</span>
    </button>
  )
}

export function GlobalObjectiveGuide() {
  const { pathname } = useLocation()
  const areObjectivesVisible = useObjectivesVisible()
  const context = getRouteObjectiveContext(pathname)
  const guide = useModuleObjectiveGuide(context?.module, context?.destination)

  return areObjectivesVisible && context && guide ? (
    <ObjectiveGuidePopup
      key={`${context.key}:${guide.id}`}
      destination={context.destination}
      guide={guide}
    />
  ) : null
}
