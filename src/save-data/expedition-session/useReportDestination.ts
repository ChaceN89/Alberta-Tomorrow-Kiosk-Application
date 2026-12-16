/**
  File: useReportDestination.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Report the place a learner is in so it becomes the active expedition and last destination.

  Usage:
  - Call from the activity, quiz, fieldwork, and map pages once they are open to the learner.

  Notes:
  - The launcher does not call this; only real destinations set the active expedition.
  - Passing no module id does nothing, so the base map can share the same component.
  - The destination is compared by value so a new object each render does not re-report.
 */

// React
import { useEffect } from 'react'

// Application code
import type { ModuleDestination } from '@/modules/destination'
import { useExpeditionSession } from './provider/useExpeditionSession'

export function useReportDestination(
  moduleId: string | undefined,
  destination: ModuleDestination,
) {
  const { reportDestination } = useExpeditionSession()
  const destinationKey = JSON.stringify(destination)

  useEffect(() => {
    if (!moduleId) return

    reportDestination(moduleId, JSON.parse(destinationKey) as ModuleDestination)
  }, [moduleId, destinationKey, reportDestination])
}
