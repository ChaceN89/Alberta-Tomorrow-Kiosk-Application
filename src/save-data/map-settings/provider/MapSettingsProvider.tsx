/**
  File: MapSettingsProvider.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Own saved map settings and persist them through the selected repository.

  Usage:
  - Wrap the app with a loading fallback; the map and profile read it with useMapSettings.

  Notes:
  - With saving on, changes are written to storage.
  - With saving off, storage is neither read nor written; changes last for this visit only and
    the earlier saved choices are kept untouched for when saving is turned back on.
 */

// React
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

// Application code
import {
  EMPTY_CONTENT,
  createDefaultMapSettings,
  getAreaSettings,
  mergeAreaSettings,
  mergeLayerSettings,
  withAreaSettings,
} from '../mapSettingsData'
import { localStorageMapSettingsRepository } from '../repository/localStorageMapSettingsRepository'
import type { MapSettingsRepository } from '../repository/MapSettingsRepository'
import type { MapSettingsContent, MapSettingsData } from '../types'
import {
  MapSettingsContext,
  type MapSettingsContextValue,
} from './MapSettingsContext'

type MapSettingsProviderProps = {
  children: ReactNode
  fallback?: ReactNode
  // Keep the repository stable for this provider's lifetime.
  repository?: MapSettingsRepository
}

export function MapSettingsProvider({
  children,
  fallback = null,
  repository = localStorageMapSettingsRepository,
}: MapSettingsProviderProps) {
  const [stored, setStored] = useState<MapSettingsData>(
    createDefaultMapSettings,
  )
  // This visit's choices while saving is off.
  const [session, setSession] = useState<MapSettingsContent>(EMPTY_CONTENT)
  const [isStorageAvailable, setIsStorageAvailable] = useState(true)
  const [loadedRepository, setLoadedRepository] =
    useState<MapSettingsRepository | null>(null)
  const storedRef = useRef(stored)
  const sessionRef = useRef(session)
  const writeQueueRef = useRef(Promise.resolve())

  useEffect(() => {
    let isCurrent = true

    void repository
      .load()
      .then((result) => {
        if (!isCurrent) return
        storedRef.current = result.settings
        setStored(result.settings)
        setIsStorageAvailable(result.isAvailable)
        setLoadedRepository(repository)
      })
      .catch((error: unknown) => {
        console.error('Failed to load map settings.', error)
        if (!isCurrent) return
        setIsStorageAvailable(false)
        setLoadedRepository(repository)
      })

    return () => {
      isCurrent = false
    }
  }, [repository])

  const persist = useCallback(
    (next: MapSettingsData) => {
      storedRef.current = next
      setStored(next)
      const write = writeQueueRef.current.then(() => repository.save(next))
      writeQueueRef.current = write.then(
        () => undefined,
        () => undefined,
      )
      void write.then(setIsStorageAvailable).catch((error: unknown) => {
        console.error('Failed to save map settings.', error)
        setIsStorageAvailable(false)
      })
    },
    [repository],
  )

  const content: MapSettingsContent = stored.isSavingEnabled ? stored : session

  // Function: Apply a change to the saved choices, or to this visit's choices when saving is off.
  const change = useCallback(
    (update: (current: MapSettingsContent) => MapSettingsContent) => {
      if (storedRef.current.isSavingEnabled) {
        const { global, maps } = update(storedRef.current)
        persist({ ...storedRef.current, global, maps })
      } else {
        sessionRef.current = update(sessionRef.current)
        setSession(sessionRef.current)
      }
    },
    [persist],
  )

  const value = useMemo<MapSettingsContextValue>(
    () => ({
      isSavingEnabled: stored.isSavingEnabled,
      isStorageAvailable,
      setSavingEnabled: (isEnabled) => {
        if (isEnabled === storedRef.current.isSavingEnabled) return
        // Turning saving off keeps what is on screen for this visit.
        sessionRef.current = isEnabled
          ? EMPTY_CONTENT
          : { global: storedRef.current.global, maps: storedRef.current.maps }
        setSession(sessionRef.current)
        persist({ ...storedRef.current, isSavingEnabled: isEnabled })
      },
      global: content.global,
      updateGlobal: (patch) =>
        change((current) => ({
          ...current,
          global: { ...current.global, ...patch },
        })),
      resetGlobal: () => change((current) => ({ ...current, global: {} })),
      getArea: (mapKey, areaId) => getAreaSettings(content, mapKey, areaId),
      updateArea: (mapKey, areaId, patch) =>
        change((current) => mergeAreaSettings(current, mapKey, areaId, patch)),
      updateLayer: (mapKey, areaId, layerId, patch) =>
        change((current) =>
          mergeLayerSettings(current, mapKey, areaId, layerId, patch),
        ),
      resetArea: (mapKey, areaId) =>
        change((current) => withAreaSettings(current, mapKey, areaId, null)),
      resetAll: async () => {
        sessionRef.current = EMPTY_CONTENT
        setSession(EMPTY_CONTENT)
        const fresh = createDefaultMapSettings()
        storedRef.current = fresh
        setStored(fresh)
        return repository.clear()
      },
    }),
    [change, content, isStorageAvailable, persist, repository, stored],
  )

  if (loadedRepository !== repository) return fallback

  return (
    <MapSettingsContext.Provider value={value}>
      {children}
    </MapSettingsContext.Provider>
  )
}
