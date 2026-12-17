/**
  File: MapInfoPanelExample.tsx | Author: Chace Nielson
  Date Created: Nov 6, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Open a sample map info panel without requiring an active map.

  Usage:
  - Rendered by DeveloperPage inside the app's MapInfoPanelProvider.

  Notes:
  - The shared panel provider owns the popout state and rendering.
 */

// Application code
import { useMapInfoPanel } from '@/module-tools/map-info-panel/hooks/useMapInfoPanel'

export function MapInfoPanelExample() {
  const { openPanel } = useMapInfoPanel()

  return (
    <section aria-labelledby="developer-map-info-title" className="space-y-4">
      <div className="space-y-2">
        <h2 id="developer-map-info-title">Map info panel</h2>
        <p className="text-muted">
          Open the map info popout from this page to test its display without a
          map.
        </p>
      </div>
      <div className="panel p-5 md:p-6">
        <button
          type="button"
          className="button"
          onClick={(event) =>
            openPanel(
              {
                title: 'Sample point of interest',
                content: (
                  <p>
                    This is example content inside the map info panel. It can be
                    opened from developer tools even when no map is displayed.
                  </p>
                ),
              },
              { origin: event.currentTarget },
            )
          }
        >
          Open map info example
        </button>
      </div>
    </section>
  )
}
