/**
  File: LayerRow.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show one layer in the layers panel with a checkbox, its title, and a colour swatch.

  Usage:
  - Rendered by MapLayersPanel for each layer in the active study area.

  Notes:
  - The swatch is the legend key; the native colour input provides the colour wheel.
 */

// Localization
import { useTranslation } from 'react-i18next'

type LayerRowProps = {
  title: string
  color: string
  isVisible: boolean
  onVisibleChange: (isVisible: boolean) => void
  onColorChange: (color: string) => void
}

export function LayerRow({
  title,
  color,
  isVisible,
  onVisibleChange,
  onColorChange,
}: LayerRowProps) {
  const { t } = useTranslation('mapping')

  return (
    <li className="mapping-layers__row">
      <label className="mapping-controls__check">
        <input
          type="checkbox"
          checked={isVisible}
          onChange={(event) => onVisibleChange(event.currentTarget.checked)}
        />
        <span className="mapping-controls__label">{title}</span>
      </label>
      <input
        type="color"
        className="mapping-layers__swatch"
        value={color}
        aria-label={t('layers.colorFor', { name: title })}
        onChange={(event) => onColorChange(event.currentTarget.value)}
      />
    </li>
  )
}
