/**
  File: CheckpointExamples.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show every module's journal entries with their required and optional checkpoints.
  - Let a developer reach checkpoints and unlock entries to watch derived state change.

  Usage:
  - Rendered by ModuleToolExamples inside the app's ExpeditionProgressProvider.

  Notes:
  - Entries are complete when every required checkpoint is reached; optional discoveries never complete them.
  - Reaching a checkpoint that is already saved publishes a reached event without changing progress.
 */

// Application code
import { getJournalDiscoveries } from '@/modules/utils/getJournalDiscoveries'
import { visibleModules } from '@/modules/registry'
import { useExpeditionProgress } from '@/save-data/expedition-progress'

export function CheckpointExamples() {
  const {
    reachCheckpoint,
    unlockEntry,
    isCheckpointReached,
    isEntryComplete,
    isEntryUnlocked,
    getExpeditionProgress,
  } = useExpeditionProgress()

  return (
    <section
      aria-labelledby="developer-checkpoints-title"
      className="space-y-4"
    >
      <div className="space-y-2">
        <h2 id="developer-checkpoints-title">
          Checkpoints and journal entries
        </h2>
        <p className="text-muted">
          Reach checkpoints to complete entries. Required checkpoints complete
          an entry; optional discoveries only add detail.
        </p>
      </div>
      {visibleModules.length === 0 && (
        <p className="panel text-muted">No modules are registered.</p>
      )}
      {visibleModules.map((module) => {
        const progress = getExpeditionProgress(module)

        return (
          <article key={module.id} className="panel space-y-4 p-5 md:p-6">
            <h3 className="font-semibold">
              {module.id} · {progress.completed} of {progress.total} entries ·{' '}
              {progress.status}
            </h3>
            <ul className="space-y-4">
              {Object.entries(module.journalEntries).map(([entryId, entry]) => {
                const optionalIds = getJournalDiscoveries(entry.media)
                  .map((discovery) => discovery.id)
                  .filter((id) => !entry.requiredCheckpoints.includes(id))

                return (
                  <li key={entryId} className="space-y-2 text-sm">
                    <p className="font-semibold">
                      {entryId}:{' '}
                      {isEntryComplete(module.id, entryId)
                        ? 'complete'
                        : isEntryUnlocked(module.id, entryId)
                          ? 'unlocked'
                          : 'locked'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        className="button-secondary"
                        onClick={() => unlockEntry(module.id, entryId)}
                      >
                        Unlock {entryId}
                      </button>
                      {[...entry.requiredCheckpoints, ...optionalIds].map(
                        (id) => (
                          <button
                            key={id}
                            type="button"
                            className="button-secondary"
                            onClick={() => reachCheckpoint(module.id, id)}
                          >
                            {isCheckpointReached(module.id, id) ? '✓ ' : ''}
                            {id}
                            {optionalIds.includes(id) ? ' (optional)' : ''}
                          </button>
                        ),
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </article>
        )
      })}
    </section>
  )
}
