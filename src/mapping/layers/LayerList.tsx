/**
  File: LayerList.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - List layers with checkboxes and colours, putting grouped layers into dropdowns.

  Usage:
  - Used by the layers panel and the profile page with their own state functions.

  Notes:
  - Ungrouped layers come first, then groups in the order their first layer appears.
  - A group starts open when any of its layers is on.
 */

// React
import { useState } from 'react'

// Application code
import { LayerGroup } from './LayerGroup'
import { LayerRow } from './LayerRow'
import type { MapLayerDefinition, MapLayerGroup } from './types'

type LayerListProps = {
  layers: readonly MapLayerDefinition[]
  getTitle: (layer: MapLayerDefinition) => string
  getGroupTitle: (group: MapLayerGroup) => string
  getColor: (layer: MapLayerDefinition) => string
  isVisible: (layer: MapLayerDefinition) => boolean
  onVisibleChange: (layerId: string, isVisible: boolean) => void
  onColorChange: (layerId: string, color: string) => void
}

export function LayerList({
  layers,
  getTitle,
  getGroupTitle,
  getColor,
  isVisible,
  onVisibleChange,
  onColorChange,
}: LayerListProps) {
  const [openIds, setOpenIds] = useState(
    () =>
      new Set(
        layers.flatMap((layer) =>
          layer.group && isVisible(layer) ? [layer.group.id] : [],
        ),
      ),
  )

  const renderRow = (layer: MapLayerDefinition) => (
    <LayerRow
      key={layer.id}
      title={getTitle(layer)}
      color={getColor(layer)}
      isVisible={isVisible(layer)}
      onVisibleChange={(value) => onVisibleChange(layer.id, value)}
      onColorChange={(color) => onColorChange(layer.id, color)}
    />
  )

  const groups = new Map<string, MapLayerDefinition[]>()
  layers.forEach((layer) => {
    if (layer.group) {
      groups.set(layer.group.id, [...(groups.get(layer.group.id) ?? []), layer])
    }
  })

  return (
    <ul className="grid gap-1">
      {layers.filter((layer) => !layer.group).map(renderRow)}
      {[...groups.values()].map((members) => {
        const group = members[0]?.group
        if (!group) return null

        return (
          <LayerGroup
            key={group.id}
            title={getGroupTitle(group)}
            visibleCount={members.filter(isVisible).length}
            totalCount={members.length}
            isOpen={openIds.has(group.id)}
            onToggleOpen={() =>
              setOpenIds((current) => {
                const next = new Set(current)
                if (!next.delete(group.id)) next.add(group.id)
                return next
              })
            }
            onAllOn={() =>
              members.forEach((layer) => onVisibleChange(layer.id, true))
            }
            onAllOff={() =>
              members.forEach((layer) => onVisibleChange(layer.id, false))
            }
          >
            {members.map(renderRow)}
          </LayerGroup>
        )
      })}
    </ul>
  )
}
