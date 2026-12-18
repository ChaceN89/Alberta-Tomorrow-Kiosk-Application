/**
  File: objectiveGuidePositionStorage.ts | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Persist the collapsed objective marker's normalized viewport position.

  Usage:
  - GlobalObjectiveGuide loads and saves the marker while the player drags it.

  Notes:
  - Relative coordinates restore the marker proportionally after a resize or on another screen.
 */
export type ObjectiveGuidePosition = {
  x: number
  y: number
}

export type ObjectiveGuidePositionScope = 'app' | 'map'

const STORAGE_KEY = 'alberta-expeditions:objective-guide-position'

function clamp(value: number) {
  return Math.max(0, Math.min(1, value))
}

type ObjectiveGuidePositionData = {
  isSavingEnabled: boolean
  app: ObjectiveGuidePosition | null
  map: ObjectiveGuidePosition | null
}

function cleanPosition(value: unknown): ObjectiveGuidePosition | null {
  if (typeof value !== 'object' || value === null) return null
  const parsed = value as { x?: unknown; y?: unknown }
  if (
    typeof parsed.x !== 'number' ||
    typeof parsed.y !== 'number' ||
    !Number.isFinite(parsed.x) ||
    !Number.isFinite(parsed.y)
  ) {
    return null
  }
  return { x: clamp(parsed.x), y: clamp(parsed.y) }
}

function loadData(): ObjectiveGuidePositionData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return { isSavingEnabled: true, app: null, map: null }
    }
    const parsed = JSON.parse(raw) as {
      isSavingEnabled?: unknown
      app?: unknown
      map?: unknown
    }
    return {
      isSavingEnabled: parsed.isSavingEnabled !== false,
      app: cleanPosition(parsed.app),
      map: cleanPosition(parsed.map),
    }
  } catch (error) {
    console.error('Failed to load objective guide position.', error)
    return { isSavingEnabled: true, app: null, map: null }
  }
}

export function isObjectiveGuidePositionSavingEnabled() {
  return loadData().isSavingEnabled
}

export function loadObjectiveGuidePosition(
  scope: ObjectiveGuidePositionScope,
): ObjectiveGuidePosition | null {
  const data = loadData()
  return data.isSavingEnabled ? data[scope] : null
}

export function saveObjectiveGuidePosition(
  scope: ObjectiveGuidePositionScope,
  position: ObjectiveGuidePosition,
) {
  const data = loadData()
  if (!data.isSavingEnabled) return true
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        isSavingEnabled: true,
        app:
          scope === 'app'
            ? { x: clamp(position.x), y: clamp(position.y) }
            : data.app,
        map:
          scope === 'map'
            ? { x: clamp(position.x), y: clamp(position.y) }
            : data.map,
      }),
    )
    return true
  } catch (error) {
    console.error('Failed to save objective guide position.', error)
    return false
  }
}

export function setObjectiveGuidePositionSavingEnabled(
  isSavingEnabled: boolean,
) {
  const data = loadData()
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...data, isSavingEnabled }),
    )
    return true
  } catch (error) {
    console.error('Failed to save objective guide position preference.', error)
    return false
  }
}

export function clearObjectiveGuidePosition(
  scope?: ObjectiveGuidePositionScope,
) {
  if (scope) {
    const data = loadData()
    data[scope] = null
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      return true
    } catch (error) {
      console.error('Failed to clear objective guide position.', error)
      return false
    }
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Failed to clear objective guide position.', error)
    return false
  }
}
