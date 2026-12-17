/**
  File: ActivityPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Testing module 1's activity page: every media sample plus a finish button.

  Usage:
  - Lazy-loaded as the testing module's activity page.

  Notes:
  - Dev-only sample page; the shared sampler does the work.
 */

// Application code
import type { ModuleActivityProps } from '@/modules/types'
import { SamplerActivityPage } from '../../testing-shared-temp/SamplerActivityPage'
import { activityCompletedCheckpoint } from '../journal/checkpoints'

export default function TestingActivity(props: ModuleActivityProps) {
  return (
    <SamplerActivityPage
      {...props}
      namespace="testing"
      finishCheckpointId={activityCompletedCheckpoint}
    />
  )
}
