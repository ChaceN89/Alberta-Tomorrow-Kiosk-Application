/**
  File: ModuleFieldworkPage.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Find a module's fieldwork session by id and render it full screen.

  Usage:
  - Rendered by /expeditions/:moduleId/field-work/:fieldworkId inside the full-screen route group.

  Notes:
  - Fieldwork supplies its own layout and HUD; this page only provides progress props.
  - Unknown modules or sessions show the shared not-found state.
 */

// React
import { Suspense } from 'react'

// Routing
import { useParams } from 'react-router-dom'

// Application code
import { Loading } from '@/components/app-states/Loading'
import { ModuleNotFound } from '@/components/modules/ModuleNotFound'
import { ModuleDestinationGate } from '@/components/modules/ModuleDestinationGate'
import { visibleModules } from '@/modules/registry'
import type { LearningModule } from '@/modules/types'
import { useReportDestination } from '@/save-data/expedition-session'
import { useModuleCheckpointProps } from './useModuleCheckpointProps'

type FieldworkRunnerProps = {
  module: LearningModule
  fieldworkId: string
}

function FieldworkRunner({ module, fieldworkId }: FieldworkRunnerProps) {
  const checkpointProps = useModuleCheckpointProps(module)
  useReportDestination(module.id, { type: 'fieldwork', fieldworkId })
  const fieldwork = module.fieldwork?.find((entry) => entry.id === fieldworkId)

  if (!fieldwork) return <ModuleNotFound />

  const Page = fieldwork.page

  return (
    <Suspense fallback={<Loading />}>
      <Page
        key={fieldwork.id}
        moduleId={module.id}
        fieldworkId={fieldwork.id}
        {...checkpointProps}
      />
    </Suspense>
  )
}

export function ModuleFieldworkPage() {
  const { moduleId, fieldworkId } = useParams()
  const module = visibleModules.find((entry) => entry.id === moduleId)

  if (!module || !fieldworkId) return <ModuleNotFound />

  return (
    <ModuleDestinationGate
      module={module}
      destination={{ type: 'fieldwork', fieldworkId }}
      isFullScreen
    >
      <FieldworkRunner module={module} fieldworkId={fieldworkId} />
    </ModuleDestinationGate>
  )
}
