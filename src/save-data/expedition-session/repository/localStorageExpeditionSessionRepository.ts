/**
  File: localStorageExpeditionSessionRepository.ts | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Persist the expedition session in this browser's localStorage.

  Usage:
  - The default repository for ExpeditionSessionProvider.

  Notes:
  - Stored data is validated on load; anything malformed is discarded.
  - Unknown destination shapes are dropped rather than trusted.
 */

// Application code
import type { ModuleDestination } from '@/modules/destination'
import {
  emptyExpeditionSession,
  type ExpeditionSession,
  type SessionDestination,
} from '../types'
import type {
  ExpeditionSessionLoadResult,
  ExpeditionSessionRepository,
} from './ExpeditionSessionRepository'

const STORAGE_KEY = 'alberta-tomorrow:expedition-session'
const STORAGE_VERSION = 1

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

// Accept only the destination shapes the app defines.
function parseDestination(value: unknown): ModuleDestination | null {
  if (!isRecord(value)) return null

  switch (value.type) {
    case 'overview':
    case 'activity':
      return { type: value.type }
    case 'explore':
      return typeof value.studyAreaId === 'string'
        ? { type: 'explore', studyAreaId: value.studyAreaId }
        : { type: 'explore' }
    case 'quiz':
      return typeof value.quizId === 'string'
        ? { type: 'quiz', quizId: value.quizId }
        : null
    case 'fieldwork':
      return typeof value.fieldworkId === 'string'
        ? { type: 'fieldwork', fieldworkId: value.fieldworkId }
        : null
    default:
      return null
  }
}

function parseSession(raw: string): ExpeditionSession {
  let parsed: unknown

  try {
    parsed = JSON.parse(raw)
  } catch {
    return emptyExpeditionSession
  }

  if (
    !isRecord(parsed) ||
    parsed.version !== STORAGE_VERSION ||
    !isRecord(parsed.session)
  ) {
    return emptyExpeditionSession
  }

  const { activeModuleId, destinations } = parsed.session
  const savedDestinations: Record<string, SessionDestination> = {}

  for (const [moduleId, saved] of Object.entries(
    isRecord(destinations) ? destinations : {},
  )) {
    const destination = isRecord(saved)
      ? parseDestination(saved.destination)
      : null

    if (destination && isRecord(saved) && typeof saved.updatedAt === 'string') {
      savedDestinations[moduleId] = { destination, updatedAt: saved.updatedAt }
    }
  }

  return {
    activeModuleId: typeof activeModuleId === 'string' ? activeModuleId : null,
    destinations: savedDestinations,
  }
}

function loadSession(): ExpeditionSessionLoadResult {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    return {
      session: raw ? parseSession(raw) : emptyExpeditionSession,
      isAvailable: true,
    }
  } catch {
    return { session: emptyExpeditionSession, isAvailable: false }
  }
}

function saveSession(session: ExpeditionSession): boolean {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: STORAGE_VERSION, session }),
    )
    return true
  } catch {
    return false
  }
}

function clearSession(): boolean {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export const localStorageExpeditionSessionRepository: ExpeditionSessionRepository =
  {
    load: async () => loadSession(),
    save: async (session) => saveSession(session),
    clear: async () => clearSession(),
  }
