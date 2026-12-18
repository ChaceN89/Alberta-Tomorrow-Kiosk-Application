/**
  File: useExpeditionSession.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Define the session context value and the hook components use to read it.

  Usage:
  - Destination pages report where they are; Base Camp reads the active expedition.

  Notes:
  - Reading outside an ExpeditionSessionProvider throws so the mistake is obvious.
 */

// React
import { createContext, useContext } from 'react'

// Application code
import type { ModuleDestination } from '@/modules/destination'
import type { ExpeditionSession } from '../types'

export type ExpeditionSessionContextValue = {
  session: ExpeditionSession
  reportDestination: (moduleId: string, destination: ModuleDestination) => void // Make the module active and remember the destination.
  stopTrackingExpedition: (moduleId: string) => void // Stop offering to continue this expedition; its progress is kept.
  clearSession: () => Promise<boolean> // Forget the active expedition and every saved destination.
}

export const ExpeditionSessionContext =
  createContext<ExpeditionSessionContextValue | null>(null)

export function useExpeditionSession() {
  const context = useContext(ExpeditionSessionContext)

  if (!context) {
    throw new Error(
      'useExpeditionSession must be used within an ExpeditionSessionProvider.',
    )
  }

  return context
}
