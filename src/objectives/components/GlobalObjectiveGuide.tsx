/**
  File: GlobalObjectiveGuide.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show the active module's objective guidance on non-map expedition pages.

  Usage:
  - Mounted once in the global overlay layer.

  Notes:
  - Overview uses its checklist and explore uses its map guidance card.
  - Activity, quiz, and fieldwork routes share this compact objective popup.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { useLocation } from 'react-router-dom'

// Application code
import { CloseButton } from '@/components/shared/CloseButton'
import type { ModuleDestination } from '@/modules/destination'
import { visibleModules } from '@/modules/registry'
import type { LearningModule } from '@/modules/types'
import { useModuleObjectiveGuide } from '../useModuleObjectiveGuide'

type RouteObjectiveContext = {
  module: LearningModule
  destination: ModuleDestination
  key: string
}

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
  module,
  destination,
}: Omit<RouteObjectiveContext, 'key'>) {
  const { t } = useTranslation('global')
  const [isOpen, setIsOpen] = useState(true)
  const guide = useModuleObjectiveGuide(module, destination)

  if (!guide) return null

  const destinationLabel =
    destination.type === 'quiz'
      ? t('sections.quizzes')
      : destination.type === 'fieldwork'
        ? t('sections.fieldwork')
        : t('sections.activity')

  return (
    <div className="pointer-events-auto fixed top-20 right-4 z-(--z-content-popover) w-md max-w-[calc(100vw-2rem)]">
      {isOpen ? (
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
              onClick={() => setIsOpen(false)}
            />
          </div>
          {guide.parentTitle && (
            <p className="text-sm font-semibold text-pine">
              {guide.parentTitle}
            </p>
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
      ) : (
        <button
          type="button"
          className="ml-auto flex size-12 items-center justify-center rounded-full border-2 border-surface bg-focus text-xl font-bold text-surface shadow-lg hover:brightness-110"
          aria-label={t('objectiveGuide.open', { title: guide.title })}
          aria-expanded={false}
          onClick={() => setIsOpen(true)}
        >
          <span aria-hidden="true">!</span>
        </button>
      )}
    </div>
  )
}

export function GlobalObjectiveGuide() {
  const { pathname } = useLocation()
  const context = getRouteObjectiveContext(pathname)

  return context ? (
    <ObjectiveGuidePopup
      key={context.key}
      module={context.module}
      destination={context.destination}
    />
  ) : null
}
