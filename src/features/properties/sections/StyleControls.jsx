import { STYLE_PRESETS, hasClass } from '@/lib/classTools'
import { useBuilderStore } from '@/store/builderStore'
import PresetButtonGroup from '../controls/PresetButtonGroup'

export default function StyleControls({ node }) {
  const classes = node.classes || ''
  const toggle = (cls, groupId) => useBuilderStore.getState().toggleClass(node.id, cls, groupId)
  const isActive = (cls) => hasClass(classes, cls)

  const radiusOptions = STYLE_PRESETS.radius.map((cls) => ({ cls, label: cls.replace('rounded-', '') }))
  const shadowOptions = STYLE_PRESETS.shadow.map((cls) => ({ cls, label: cls.replace('shadow-', '') }))

  return (
    <div className="space-y-1">
      <PresetButtonGroup
        label="Border radius"
        options={radiusOptions}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'radius')}
      />
      <PresetButtonGroup
        label="Shadow"
        options={shadowOptions}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'shadow')}
      />
    </div>
  )
}
