import ClassChips from '../controls/ClassChips'
import { Field, TextInput } from '@/components/ui/Field'
import { useBuilderStore } from '@/store/builderStore'
import { addClass, removeClass } from '@/lib/classTools'

export default function ClassesEditor({ node }) {
  const id = node.id
  const classes = node.classes || ''

  const setClasses = (next) => useBuilderStore.getState().setClasses(id, next)

  const handleAdd = (raw) => {
    let next = classes
    raw
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((token) => {
        next = addClass(next, token)
      })
    if (next !== classes) setClasses(next)
  }

  const handleRemove = (token) => setClasses(removeClass(classes, token))

  const handleLive = (value) =>
    useBuilderStore.getState().updateNode(id, { classes: value }, { transient: true })

  return (
    <div className="space-y-2.5">
      <ClassChips classes={classes} onAdd={handleAdd} onRemove={handleRemove} />
      <Field label="Classes (text)">
        <TextInput
          value={classes}
          onChange={(e) => handleLive(e.target.value)}
          onBlur={() => useBuilderStore.getState().commitTransient()}
          placeholder="text-sm font-semibold"
          className="font-mono"
        />
      </Field>
    </div>
  )
}
