/**
  File: FieldworkStub.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - The ordered testing module's fieldwork session; visiting it unlocks the final quiz.

  Usage:
  - Lazy-loaded as the ordered module's fieldwork page with id "stub".

  Notes:
  - Dev-only sample page; the shared stub does the work.
 */

// Application code
import type { ModuleFieldworkProps } from '@/modules/types'
import { FieldworkStubPage } from '../../testing-shared-temp/FieldworkStubPage'
import { fieldworkVisitedCheckpoint } from '../journal/checkpoints'

export default function FieldworkStub(props: ModuleFieldworkProps) {
  return (
    <FieldworkStubPage
      {...props}
      namespace="testingOrdered"
      visitedCheckpointId={fieldworkVisitedCheckpoint}
    />
  )
}
