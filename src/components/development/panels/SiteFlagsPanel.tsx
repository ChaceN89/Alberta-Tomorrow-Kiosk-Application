/**
  File: SiteFlagsPanel.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Group developer actions that change saved site and module state.

  Usage:
  - DisplayTesting opens this panel from the developer tools menu.

  Notes:
  - None.
 */

// Application code
import { DevPanel } from './DevPanel'
import { visibleModules } from '@/modules/registry'
import { useExpeditionProgress } from '@/save-data/expedition-progress'
import { useExpeditionProgressDevTools } from '@/save-data/expedition-progress/development/useExpeditionProgressDevTools'

type SiteFlagsPanelProps = {
  onClose: () => void
  onResetSite: () => void
  onResetJournal: () => void
  onResetBaseMap: () => void
  onMarkAllBasePoisDiscovered: () => void
}

export function SiteFlagsPanel({
  onClose,
  onResetSite,
  onResetJournal,
  onResetBaseMap,
  onMarkAllBasePoisDiscovered,
}: SiteFlagsPanelProps) {
  const { getExpeditionProgress } = useExpeditionProgress()
  const { completeModule, restartModule, setModuleDiscovered } =
    useExpeditionProgressDevTools()
  const progress = visibleModules.map((module) => getExpeditionProgress(module))
  const areAllDiscovered = progress.every(
    (item) => item.status !== 'notStarted',
  )
  const areAllComplete = progress.every((item) => item.completed >= item.total)

  const toggleAllDiscovered = () => {
    visibleModules.forEach((module) =>
      setModuleDiscovered(module.id, !areAllDiscovered),
    )
  }

  const toggleAllComplete = () => {
    visibleModules.forEach((module) =>
      areAllComplete ? restartModule(module.id) : completeModule(module.id),
    )
  }

  return (
    <DevPanel title="Site flags" onBack={onClose}>
      <p className="mb-3 text-sm text-muted">
        Actions in this panel change only browser-local data; they do not update
        your shared account profile or remote data.
      </p>
      <div className="space-y-4">
        <section aria-labelledby="dev-reset-heading" className="space-y-2">
          <h3 id="dev-reset-heading" className="font-semibold text-muted">
            Clear local browser data
          </h3>
          <div className="grid gap-2">
            <button
              type="button"
              className="button-danger w-full"
              onClick={onResetSite}
            >
              Reset local site data
            </button>
            <button
              type="button"
              className="button-danger w-full"
              onClick={onResetJournal}
            >
              Reset local expedition progress
            </button>
            <button
              type="button"
              className="button-danger w-full"
              onClick={onResetBaseMap}
            >
              Reset base POI discoveries
            </button>
          </div>
        </section>
        <section aria-labelledby="dev-set-flags-heading" className="space-y-2">
          <h3 id="dev-set-flags-heading" className="font-semibold text-muted">
            Set local test state
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={
                areAllDiscovered ? 'button-danger' : 'button-secondary'
              }
              onClick={toggleAllDiscovered}
            >
              {areAllDiscovered ? 'Set all undiscovered' : 'Set all discovered'}
            </button>
            <button
              type="button"
              className={areAllComplete ? 'button-danger' : 'button'}
              onClick={toggleAllComplete}
            >
              {areAllComplete ? 'Reset all modules' : 'Complete all modules'}
            </button>
            <button
              type="button"
              className="button-secondary col-span-2 w-full"
              onClick={onMarkAllBasePoisDiscovered}
            >
              Mark all base POIs as discovered
            </button>
          </div>
        </section>
      </div>
    </DevPanel>
  )
}
