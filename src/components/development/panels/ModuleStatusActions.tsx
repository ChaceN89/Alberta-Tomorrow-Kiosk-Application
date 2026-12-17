/**
  File: ModuleStatusActions.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show one selected module's preload state, navigation, and progress controls.

  Usage:
  - Rendered by ModuleStatusPanel after a developer selects a module.

  Notes:
  - Mutations remain browser-local and use the expedition development tools.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Routing
import { Link } from 'react-router-dom'

// Application code
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useExpeditionProgressDevTools } from '@/save-data/expedition-progress/development/useExpeditionProgressDevTools'
import { getModuleActivityPath, getModuleOverviewPath } from '@/modules/routes'
import type { ModulePreloadState } from '@/modules/useModulePreload'
import { useModulePreload } from '@/modules/useModulePreload'
import type { LearningModule } from '@/modules/types'

type ModuleStatusActionsProps = {
  module: LearningModule
  preloadState: ModulePreloadState
  onClose: () => void
}

export function ModuleStatusActions({
  module,
  preloadState,
  onClose,
}: ModuleStatusActionsProps) {
  const { t } = useTranslation(module.translationNamespace)
  const { isModuleReady, preloadModule } = useModulePreload()
  const { getExpeditionProgress, startExpedition } = useExpeditionProgress()
  const {
    completeModule,
    progressNextCheckpoint,
    randomizeModuleCheckpoints,
    restartModule,
    setModuleDiscovered,
  } = useExpeditionProgressDevTools()
  const title = t('title', { lng: 'en' })
  const isCurrent = preloadState.moduleId === module.id
  const status = isCurrent
    ? preloadState.status
    : isModuleReady(module.id)
      ? 'ready'
      : 'idle'
  const progress = isCurrent
    ? preloadState.progress
    : status === 'ready'
      ? 100
      : 0
  const statusLabel =
    status === 'idle'
      ? 'Not loaded'
      : status === 'loading'
        ? 'Loading'
        : status === 'ready'
          ? 'Ready'
          : 'Error'
  const expeditionProgress = getExpeditionProgress(module)
  const canProgressCheckpoint =
    expeditionProgress.completed < expeditionProgress.total

  return (
    <section className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-pine">{statusLabel}</p>
          <p className="text-sm text-muted">
            Journal progress: {expeditionProgress.completed}/
            {expeditionProgress.total}
          </p>
        </div>
        <button
          type="button"
          className="button-secondary min-h-10 shrink-0 px-3 py-2 text-sm"
          disabled={status === 'ready' || status === 'loading'}
          onClick={() => void preloadModule(module)}
        >
          {status === 'error' ? 'Retry' : status === 'ready' ? 'Ready' : 'Load'}
        </button>
      </div>
      {status === 'loading' && (
        <div
          role="progressbar"
          aria-label={`Loading progress for ${title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-2 overflow-hidden rounded-full bg-line"
        >
          <div
            className="h-full bg-pine transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      <div className="grid grid-cols-3 gap-2">
        <Link
          className="button-secondary dev-module-button"
          to={getModuleOverviewPath(module.id)}
          onClick={onClose}
        >
          <span aria-hidden="true">▤</span>
          Overview
        </Link>
        <Link
          className="button dev-module-button"
          to={
            module.activityPage
              ? getModuleActivityPath(module.id)
              : getModuleOverviewPath(module.id)
          }
          onClick={() => {
            startExpedition(module.id)
            onClose()
          }}
        >
          <span aria-hidden="true">▶</span>
          Start
        </Link>
        <button
          type="button"
          className="button-danger dev-module-button"
          aria-label={`Restart ${title} and clear its checkpoints and journal discoveries`}
          disabled={module.checkpoints.length === 0}
          onClick={() => restartModule(module.id)}
        >
          <span aria-hidden="true">↻</span>
          Reset
        </button>
        <button
          type="button"
          className="button-secondary dev-module-button"
          aria-label={`Progress (${expeditionProgress.completed}/${expeditionProgress.total})`}
          disabled={!canProgressCheckpoint}
          onClick={() => progressNextCheckpoint(module.id)}
        >
          <span aria-hidden="true">⏭</span>
          Simulate
        </button>
        <button
          type="button"
          className="button dev-module-button"
          aria-label={`Complete all checkpoints for ${title}`}
          disabled={!canProgressCheckpoint}
          onClick={() => completeModule(module.id)}
        >
          <span aria-hidden="true">✓</span>
          Complete
        </button>
        <button
          type="button"
          className="button-secondary dev-module-button"
          aria-label={`Randomize completed checkpoints for ${title}`}
          disabled={module.checkpoints.length === 0}
          onClick={() => randomizeModuleCheckpoints(module.id)}
        >
          <span aria-hidden="true">🎲</span>
          Randomize
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 border-t border-line pt-3">
        <button
          type="button"
          className="button-secondary dev-module-button"
          aria-label={`Set ${title} as discovered without opening it`}
          disabled={expeditionProgress.status !== 'notStarted'}
          onClick={() => setModuleDiscovered(module.id, true)}
        >
          Set discovered
        </button>
        <button
          type="button"
          className="button-danger dev-module-button"
          aria-label={`Set ${title} as undiscovered and clear its progress`}
          disabled={expeditionProgress.status === 'notStarted'}
          onClick={() => setModuleDiscovered(module.id, false)}
        >
          Set undiscovered
        </button>
      </div>
    </section>
  )
}
