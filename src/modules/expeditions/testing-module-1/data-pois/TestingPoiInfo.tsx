/**
  File: TestingPoiInfo.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the testing module's single map point of interest in the Map Info Panel.

  Usage:
  - Rendered by the map as the POI's infoContent.

  Notes:
  - Text only for now; layers and richer POI content arrive with the map work.
 */

// Localization
import { useTranslation } from 'react-i18next'

export function TestingPoiInfo() {
  const { t } = useTranslation('testing')

  return <p>{t('poi.testing.description')}</p>
}
