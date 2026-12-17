/**
  File: MissingCheckpointList.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - List the checkpoints a locked destination still needs, by readable name.

  Usage:
  - Rendered by the launcher beside locked destinations and by ModuleDestinationGate.

  Notes:
  - Names come from the module's journal copy through useCheckpointLabels.
 */

// Application code
import type { LearningModule } from '@/modules/types'
import { useCheckpointLabels } from './useCheckpointLabels'

type MissingCheckpointListProps = {
  module: LearningModule
  checkpointIds: readonly string[]
}

export function MissingCheckpointList({
  module,
  checkpointIds,
}: MissingCheckpointListProps) {
  const getLabel = useCheckpointLabels(module)

  return (
    <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
      {checkpointIds.map((id) => (
        <li key={id}>{getLabel(id)}</li>
      ))}
    </ul>
  )
}
