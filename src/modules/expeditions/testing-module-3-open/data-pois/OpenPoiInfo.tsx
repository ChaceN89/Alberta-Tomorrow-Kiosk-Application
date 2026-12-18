/**
  File: OpenPoiInfo.tsx | Author: Chace Nielson
  Date Created: Dec 18, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Render simple information for the two open-flow map discoveries.

  Usage:
  - Exported functions are registered as POI info content.

  Notes:
  - Selecting either POI reaches its own discovery checkpoint.
 */

// Localization
import { useTranslation } from 'react-i18next'

function PoiCopy({ id }: { id: 'one' | 'two' }) {
  const { t } = useTranslation('testingThree')
  return <p className="text-muted">{t(`poi.${id}.description`)}</p>
}

export function OpenPoiOneInfo() {
  return <PoiCopy id="one" />
}

export function OpenPoiTwoInfo() {
  return <PoiCopy id="two" />
}
