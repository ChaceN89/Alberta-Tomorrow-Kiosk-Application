/**
  File: ModuleStatusPanel.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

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
import { DevPanel } from './DevPanel'
import { ModuleInventory } from './ModuleInventory'
import { ModuleStatusActions } from './ModuleStatusActions'

type ModuleStatusPanelProps = {
  preloadState: ModulePreloadState
  onClose: () => void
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
                <li key={module.id}>
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border border-line p-3 text-left hover:bg-canvas"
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
                </li>
              )
            })}
          </ul>
        </>
      )}
    </DevPanel>
  )
}
