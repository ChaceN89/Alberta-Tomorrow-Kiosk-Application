/**
  File: CrowsnestPassPoi.tsx | Author: Chace Nielson
  Date Created: Nov 9, 2026
  Date Updated: Dec 14, 2026

  Description:
  - Present Crowsnest Pass and the supplied mountain landscape photograph.

  Usage:
  - Rendered as the final POI in the Frank Slide expedition.

  Notes:
  - Opening the POI records exploration; viewing its image adds no checkpoint.
 */

// Localization
import { useTranslation } from 'react-i18next'

// Application code
import { PoiInfoImage } from '@/mapping/POIs/poi-components/PoiInfoImage'
import { crowsnestPass } from '../../data/images'

export function CrowsnestPassPoi() {
  const { t } = useTranslation('frankSlide')

  return (
    <div className="space-y-4">
      <p>{t('poi.crowsnestPass.description')}</p>
      <PoiInfoImage
        image={{
          src: crowsnestPass.src,
          title: t(crowsnestPass.viewer.title),
          description: t(crowsnestPass.viewer.description),
          alt: t(crowsnestPass.viewer.alt),
        }}
      />
    </div>
  )
}
