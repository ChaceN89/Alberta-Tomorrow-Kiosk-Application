/**
  File: ExpeditionActivity.tsx | Author: Chace Nielson
  Date Created: Oct 28, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Connect an activity page to the module's saved checkpoints.
  - Suspend activity rendering until its lazy-loaded component is available.

  Usage:
  - Rendered by ModuleActivity after the selected activity is ready.

  Notes:
  - Progress binding lives in useModuleCheckpointProps so every destination page shares it.
 */

// React
import { Suspense } from 'react'

// Application code
import { Loading } from '@/components/app-states/Loading'
import type { ModuleActivityComponent } from '@/modules/types'
import type { ModuleActivityProps } from './types'
import { useReportDestination } from '@/save-data/expedition-session'
import { useModuleCheckpointProps } from './useModuleCheckpointProps'

type ExpeditionActivityRunnerProps = ModuleActivityProps & {
  Activity: ModuleActivityComponent
}

export function ExpeditionActivity({
  module,
  Activity,
}: ExpeditionActivityRunnerProps) {
  const checkpointProps = useModuleCheckpointProps(module)
  useReportDestination(module.id, { type: 'activity' })

  // The module activity page supplies the module-specific learner experience.
  return (
    <Suspense fallback={<Loading />}>
      <Activity key={module.id} moduleId={module.id} {...checkpointProps} />
    </Suspense>
  )
}
