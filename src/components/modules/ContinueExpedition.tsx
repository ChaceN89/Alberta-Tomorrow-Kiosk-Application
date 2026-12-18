/**
  File: ContinueExpedition.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Offer to resume the active expedition at the last place the learner visited, or stop tracking it.

  Usage:
  - Rendered at the top of Base Camp.

  Notes:
  - Hidden when there is nothing to continue or the learner dismisses it for now.
  - Stopping tracking asks for confirmation and only forgets the saved place; journal progress is kept.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { getDestinationPath } from '@/modules/routes'
import { useContinuableExpedition } from '@/modules/useContinuableExpedition'
import { useExpeditionSession } from '@/save-data/expedition-session'
import { StopTrackingExpeditionDialog } from './StopTrackingExpeditionDialog'

export function ContinueExpedition() {
  const { t, i18n } = useTranslation('home')
  const { stopTrackingExpedition } = useExpeditionSession()
  const continuable = useContinuableExpedition()
  const [isDismissed, setIsDismissed] = useState(false)
  const [isStopTrackingOpen, setIsStopTrackingOpen] = useState(false)

  if (!continuable || isDismissed) return null

  const { module, destination } = continuable
  const ModuleIcon = module.icon
  const translate = (key: string) =>
    i18n.t(key, { ns: module.translationNamespace, defaultValue: key })
  const title =
    destination.type === 'quiz'
      ? translate(
          module.quizzes?.find((quiz) => quiz.id === destination.quizId)
            ?.titleKey ?? '',
        )
      : destination.type === 'fieldwork'
        ? translate(
            module.fieldwork?.find(
              (entry) => entry.id === destination.fieldworkId,
            )?.titleKey ?? '',
          )
        : ''
  const moduleTitle = translate(module.titleKey)

  return (
    <section
      aria-labelledby="continue-title"
      className="panel flex flex-wrap items-center justify-between gap-4"
    >
      <div className="flex items-center gap-4">
        <ModuleIcon className="size-12 shrink-0 text-pine" />
        <div className="space-y-1">
          <h2 id="continue-title" className="text-lg">
            {t('continue.title')}
          </h2>
          <p className="text-muted">
            {t('continue.where', {
              module: moduleTitle,
              place: t(`continue.places.${destination.type}`, { title }),
            })}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          className="button"
          to={getDestinationPath(module.id, destination)}
        >
          {t('continue.button')}
        </Link>
        <button
          type="button"
          className="button-secondary"
          onClick={() => setIsDismissed(true)}
        >
          {t('continue.dismiss')}
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() => setIsStopTrackingOpen(true)}
        >
          {t('continue.stopTracking')}
        </button>
      </div>
      <StopTrackingExpeditionDialog
        expeditionTitle={moduleTitle}
        isOpen={isStopTrackingOpen}
        onCancel={() => setIsStopTrackingOpen(false)}
        onConfirm={() => {
          setIsStopTrackingOpen(false)
          stopTrackingExpedition(module.id)
        }}
      />
    </section>
  )
}
