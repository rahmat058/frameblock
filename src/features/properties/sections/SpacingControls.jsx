import { SPACING_PRESETS, hasClass } from '@/lib/classTools'
import { useBuilderStore } from '@/store/builderStore'
import PresetButtonGroup from '../controls/PresetButtonGroup'

export default function SpacingControls({ node }) {
  const classes = node.classes || ''
  const toggle = (cls, groupId) => useBuilderStore.getState().toggleClass(node.id, cls, groupId)
  const isActive = (cls) => hasClass(classes, cls)

  return (
    <div className="space-y-0.5">
      {SPACING_PRESETS.map((group) => (
        <PresetButtonGroup
          key={group.id}
          label={group.label}
          options={group.values.map((value) => ({ cls: `${group.prefix}-${value}`, label: value }))}
          isActive={isActive}
          onToggle={(cls) => toggle(cls, group.id)}
        />
      ))}
    </div>
  )
}
