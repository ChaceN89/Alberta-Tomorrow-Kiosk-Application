/**
  File: FieldworkStub.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Testing module 1's fieldwork page, a minimal full-screen session.

  Usage:
  - Lazy-loaded as the testing module's fieldwork page with id "stub".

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
      namespace="testing"
      visitedCheckpointId={fieldworkVisitedCheckpoint}
    />
  )
}
