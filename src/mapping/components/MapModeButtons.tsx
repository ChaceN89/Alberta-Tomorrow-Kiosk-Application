/**
  File: MapModeButtons.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Render the 2D/3D and plane buttons as dark round icon buttons in the map's top row.

  Usage:
  - Rendered by ExploreMapNavBar between the journal button and the expedition menu.

  Notes:
  - Dark buttons do something when pressed; light buttons open a dropdown.
  - The terrain button names the mode it takes you to; the plane button uses an action icon.
  - The 2D/3D button works while flying too: it leaves the plane first, then switches the view.
  - Map actions are provided by AlbertaMap through MapControlsContext.
 */

// React
import { useEffect, useRef } from 'react'

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { PlaneIcon } from '@/components/icons/PlaneIcon'
import { ReturnIcon } from '@/components/icons/ReturnIcon'
import { Tooltip } from '@/components/shared/Tooltip'
import { useMapControls } from './MapControlsContext'

const BUTTON_CLASS =
  'flex size-12 items-center justify-center rounded-full border border-ink bg-ink text-surface shadow-lg hover:bg-pine-dark disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export function MapModeButtons() {
  const {
    isMapReady,
    isStyleLoading,
    isResettingMap,
    isTerrainEnabled,
    isTerrainTransitioning,
    isFlyoverEnabled,
    isFlyoverTransitioning,
    isPlaneAvailable,
    onToggleTerrain,
    onToggleFlyover,
  } = useMapControls()
  const { t } = useTranslation('mapping')
  const isIdle =
    isMapReady && !isStyleLoading && !isTerrainTransitioning && !isResettingMap
  const isDisabled = !isIdle || isFlyoverTransitioning
  const terrainLabel = t(
    isTerrainEnabled ? 'terrain.switchTo2d' : 'terrain.switchTo3d',
  )
  const terrainModeLabel = t(isTerrainEnabled ? 'view.mode2d' : 'view.mode3d')
  const flyoverLabel = t(isFlyoverEnabled ? 'view.map' : 'view.flyover')

  // Switching the view while flying waits until the plane has landed.
  const isTerrainSwitchPending = useRef(false)
  useEffect(() => {
    if (
      !isTerrainSwitchPending.current ||
      isFlyoverEnabled ||
      isFlyoverTransitioning ||
      !isIdle
    )
      return

    isTerrainSwitchPending.current = false
    onToggleTerrain()
  }, [isFlyoverEnabled, isFlyoverTransitioning, isIdle, onToggleTerrain])

  const switchTerrain = () => {
    if (isFlyoverEnabled) {
      isTerrainSwitchPending.current = true
      onToggleFlyover()
      return
    }
    onToggleTerrain()
  }

  return (
    <>
      <Tooltip text={terrainLabel}>
        <button
          type="button"
          className={BUTTON_CLASS}
          disabled={isDisabled}
          aria-label={terrainLabel}
          title={terrainLabel}
          onClick={switchTerrain}
        >
          <span className="text-sm font-bold" aria-hidden="true">
            {terrainModeLabel}
          </span>
        </button>
      </Tooltip>
      {(isPlaneAvailable || isFlyoverEnabled) && (
        <Tooltip text={flyoverLabel}>
          <button
            type="button"
            className={BUTTON_CLASS}
            disabled={isDisabled}
            aria-label={flyoverLabel}
            onClick={onToggleFlyover}
          >
            {isFlyoverEnabled ? (
              <ReturnIcon className="size-6" />
            ) : (
              <PlaneIcon className="size-6" />
            )}
          </button>
        </Tooltip>
      )}
    </>
  )
}
