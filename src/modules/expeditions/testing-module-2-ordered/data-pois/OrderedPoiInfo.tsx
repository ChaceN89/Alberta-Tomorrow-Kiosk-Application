/**
  File: OrderedPoiInfo.tsx | Author: Chace Nielson
  Date Created: Dec 16, 2026
  Date Updated: Dec 16, 2026

  Description:
  - Show the info panel text for the ordered testing module's three map points.

  Usage:
  - Registered as the infoContent of each point in pois.ts.

  Notes:
  - Dev-only sample copy from the testingOrdered namespace.
 */

// Localization
import { useTranslation } from 'react-i18next'

export function OrderedPoiOneInfo() {
  const { t } = useTranslation('testingOrdered')

  return <p>{t('poi.one.description')}</p>
}

export function OrderedPoiTwoInfo() {
  const { t } = useTranslation('testingOrdered')

  return <p>{t('poi.two.description')}</p>
}

export function OrderedPoiNorthInfo() {
  const { t } = useTranslation('testingOrdered')

  return <p>{t('poi.north.description')}</p>
}
