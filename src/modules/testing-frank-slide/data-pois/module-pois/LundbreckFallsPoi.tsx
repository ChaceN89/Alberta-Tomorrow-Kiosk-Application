/**
  File: LundbreckFallsPoi.tsx | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Present Lundbreck Falls and the supplied waterfall photograph.

  Usage:
  - Rendered in the Frank Slide expedition's map info panel.

  Notes:
  - Opening the POI records exploration; no additional interactions are required.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { PoiInfoImage } from '@/mapping/POIs/poi-components/PoiInfoImage'
import { lundbreckFalls } from '../../data/images'

export function LundbreckFallsPoi() {
  const { t } = useTranslation('frankSlide')

  return (
    <div className="space-y-4">
      <p>{t('poi.lundbreckFalls.description')}</p>
      <PoiInfoImage
        image={{
          src: lundbreckFalls.src,
          alt: t(lundbreckFalls.viewer.alt),
          title: t(lundbreckFalls.viewer.title),
          description: t(lundbreckFalls.viewer.description),
        }}
      />
    </div>
  )
}
