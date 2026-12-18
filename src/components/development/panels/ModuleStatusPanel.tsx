/**
  File: ModuleStatusPanel.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Let developers select a module, then inspect its controls and configured components.

  Usage:
  - Open Modules from the development tools menu.

  Notes:
  - The list stays compact; one detail view is open at a time.
 */

// React
import { useState } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { visibleModules } from '@/modules/registry'
import type { ModulePreloadState } from '@/modules/useModulePreload'
import { useModulePreload } from '@/modules/useModulePreload'
import type { LearningModule } from '@/modules/types'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useExpeditionProgressDevTools } from '@/save-data/expedition-progress/development/useExpeditionProgressDevTools'
import { DevPanel } from './DevPanel'
import { ModuleInventory } from './ModuleInventory'
import { ModuleStatusActions } from './ModuleStatusActions'
import { ModuleProgressSimulator } from './ModuleProgressSimulator'

type ModuleStatusPanelProps = {
  preloadState: ModulePreloadState
  onClose: () => void
}

function ModuleQuickActions({
  module,
  title,
}: {
  module: LearningModule
  title: string
}) {
  const { getExpeditionProgress } = useExpeditionProgress()
  const { completeModule, restartModule, setModuleDiscovered } =
    useExpeditionProgressDevTools()
  const progress = getExpeditionProgress(module)
  const discovered = progress.status !== 'notStarted'
  const complete = progress.completed >= progress.total

  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        className={discovered ? 'button-danger' : 'button-secondary'}
        onClick={() => setModuleDiscovered(module.id, !discovered)}
        aria-label={`${discovered ? 'Set undiscovered' : 'Set discovered'}: ${title}`}
      >
        {discovered ? 'Set undiscovered' : 'Set discovered'}
      </button>
      <button
        type="button"
        className={complete ? 'button-danger' : 'button'}
        onClick={() =>
          complete ? restartModule(module.id) : completeModule(module.id)
        }
        aria-label={`${complete ? 'Reset' : 'Complete'}: ${title}`}
      >
        {complete ? 'Reset' : 'Complete'}
      </button>
    </div>
  )
}

export function ModuleStatusPanel({
  preloadState,
  onClose,
}: ModuleStatusPanelProps) {
  const { i18n } = useTranslation()
  const { isModuleReady } = useModulePreload()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = visibleModules.find((module) => module.id === selectedId)
  const selectedTitle = selected
    ? i18n.t(selected.titleKey, {
        ns: selected.translationNamespace,
        lng: 'en',
      })
    : null

  return (
    <DevPanel
      title={selectedTitle ?? 'Modules'}
      onBack={selected ? () => setSelectedId(null) : onClose}
      backLabel={selected ? 'Back to modules' : 'Back to developer tools'}
    >
      {selected ? (
        <div className="space-y-4">
          <ModuleStatusActions
            module={selected}
            preloadState={preloadState}
            onClose={onClose}
          />
          <ModuleProgressSimulator module={selected} />
          <ModuleInventory module={selected} />
        </div>
      ) : (
        <>
          <p className="mb-3 text-sm text-muted">
            Select a module to inspect its loading state, controls, and
            components. Progress changes affect this browser only.
          </p>
          <ul className="space-y-2">
            {visibleModules.map((module) => {
              const title = i18n.t(module.titleKey, {
                ns: module.translationNamespace,
                lng: 'en',
              })
              const status =
                preloadState.moduleId === module.id
                  ? preloadState.status
                  : isModuleReady(module.id)
                    ? 'ready'
                    : 'idle'

              return (
                <li
                  key={module.id}
                  className="space-y-2 rounded-xl border border-line p-3"
                >
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-3 rounded-lg p-2 text-left hover:bg-canvas"
                    onClick={() => setSelectedId(module.id)}
                  >
                    <span className="min-w-0">
                      <strong className="block">{title}</strong>
                      <span className="block text-sm text-muted">
                        {module.id} · {status}
                      </span>
                    </span>
                    <span aria-hidden="true">→</span>
                  </button>
                  <ModuleQuickActions module={module} title={title} />
                </li>
              )
            })}
          </ul>
        </>
      )}
    </DevPanel>
  )
}
