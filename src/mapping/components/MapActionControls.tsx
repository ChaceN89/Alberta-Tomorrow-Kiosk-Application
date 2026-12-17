/**
  File: MapActionControls.tsx | Author: Chace Nielson
  Date Created: Oct 30, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show the Paused badge at the bottom-left of the explore map while the plane is paused.

  Usage:
  - Rendered at the bottom-left of each explore map; renders nothing unless flight is paused.

  Notes:
  - The 2D/3D and plane buttons are in MapModeButtons, in the top row.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { useMapControls } from './MapControlsContext'

export function MapActionControls() {
  const { isFlyoverEnabled, isFlyoverPaused } = useMapControls()
  const { t } = useTranslation('mapping')

  if (!isFlyoverEnabled || !isFlyoverPaused) return null

  return (
    <section className="mapping-actions" aria-label={t('view.actions')}>
      <div className="mapping-actions__pause" role="status">
        <strong className="mapping-flyover-panel__badge">
          {t('flyover.paused')}
        </strong>
      </div>
    </section>
  )
}
