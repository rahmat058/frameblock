import { TYPOGRAPHY_PRESETS, hasClass } from '@/lib/classTools'
import { useBuilderStore } from '@/store/builderStore'
import PresetButtonGroup from '../controls/PresetButtonGroup'
import FontPicker from '../controls/FontPicker'

export default function TypographyControls({ node }) {
  const classes = node.classes || ''
  const toggle = (cls, exclusiveKey = null) =>
    useBuilderStore.getState().toggleClass(node.id, cls, exclusiveKey)
  const isActive = (cls) => hasClass(classes, cls)

  const sizeOptions = TYPOGRAPHY_PRESETS.sizes.map((cls) => ({ cls, label: cls.replace('text-', '') }))
  const weightOptions = TYPOGRAPHY_PRESETS.weights.map((cls) => ({
    cls,
    label: cls.replace('font-', ''),
  }))

  return (
    <div className="space-y-1">
      <PresetButtonGroup
        label="Size"
        options={sizeOptions}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'font-size')}
      />
      <PresetButtonGroup
        label="Weight"
        options={weightOptions}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'font-weight')}
      />
      <PresetButtonGroup
        label="Align"
        options={TYPOGRAPHY_PRESETS.aligns}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'text-align')}
        mono={false}
      />
      <PresetButtonGroup
        label="Decoration"
        options={TYPOGRAPHY_PRESETS.decorations}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'decoration')}
        mono={false}
      />
      <PresetButtonGroup
        label="Transform"
        options={TYPOGRAPHY_PRESETS.transforms}
        isActive={isActive}
        onToggle={(cls) => toggle(cls, 'transform')}
        mono={false}
      />
      <PresetButtonGroup
        label="Emphasis"
        options={TYPOGRAPHY_PRESETS.italics}
        isActive={isActive}
        onToggle={(cls) => toggle(cls)}
        mono={false}
      />
      <div>
        <div className="mb-1 mt-2 text-[10px] font-medium text-slate-400">Font family</div>
        <FontPicker classes={classes} onToggle={(cls) => toggle(cls, 'font-family')} />
      </div>
    </div>
  )
}
