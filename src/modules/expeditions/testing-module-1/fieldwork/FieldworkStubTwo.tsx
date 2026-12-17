/**
  File: FieldworkStubTwo.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Testing module 1's second fieldwork page, which exists so the fieldwork list has several items.

  Usage:
  - Lazy-loaded as the testing module's fieldwork page with id "stub-two".

  Notes:
  - Dev-only sample page; the shared stub does the work.
  - Its checkpoint is not required by any journal entry.
 */

// Application code
import type { ModuleFieldworkProps } from '@/modules/types'
import { FieldworkStubPage } from '../../testing-shared-temp/FieldworkStubPage'
import { fieldworkTwoVisitedCheckpoint } from '../journal/checkpoints'

export default function FieldworkStubTwo(props: ModuleFieldworkProps) {
  return (
    <FieldworkStubPage
      {...props}
      namespace="testing"
      visitedCheckpointId={fieldworkTwoVisitedCheckpoint}
    />
  )
}
