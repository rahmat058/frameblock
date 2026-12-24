import { useBuilderStore } from '@/store/builderStore'
import ColorPicker from '../controls/ColorPicker'

export default function ColorControls({ node }) {
  const classes = node.classes || ''
  const toggle = (cls, exclusiveKey) =>
    useBuilderStore.getState().toggleClass(node.id, cls, exclusiveKey)

  return (
    <div className="space-y-3.5">
      <ColorPicker
        kind="text"
        label="Text color"
        classes={classes}
        onToggle={(cls) => toggle(cls, 'text-color')}
      />
      <ColorPicker
        kind="bg"
        label="Background"
        classes={classes}
        onToggle={(cls) => toggle(cls, 'bg-color')}
      />
      <ColorPicker
        kind="border"
        label="Border color"
        classes={classes}
        onToggle={(cls) => toggle(cls, 'border-color')}
      />
    </div>
  )
}
