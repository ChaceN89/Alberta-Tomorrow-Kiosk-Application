/**
  File: LayerToggle.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Show a checkbox with a title and short help line for a group of map content.

  Usage:
  - Used by MapLayersPanel for places, points of interest, and hotspots.

  Notes:
  - Matches the checkbox style of the map settings panel.
 */
type LayerToggleProps = {
  label: string
  help: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function LayerToggle({
  label,
  help,
  checked,
  onChange,
}: LayerToggleProps) {
  return (
    <label className="mapping-controls__check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.currentTarget.checked)}
      />
      <span className="mapping-controls__check-copy">
        <span className="mapping-controls__label">{label}</span>
        <span className="mapping-controls__help">{help}</span>
      </span>
    </label>
  )
}
