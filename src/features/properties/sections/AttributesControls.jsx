import { Field, TextInput } from '@/components/ui/Field'
import { useBuilderStore } from '@/store/builderStore'

export default function AttributesControls({ node }) {
  const id = node.id
  const live = (key, value) =>
    useBuilderStore.getState().updateNode(id, { attrs: { [key]: value } }, { transient: true })
  const commit = () => useBuilderStore.getState().commitTransient()

  return (
    <div className="space-y-2.5">
      <Field label="ID attribute">
        <TextInput
          value={node.attrs?.id || ''}
          onChange={(e) => live('id', e.target.value)}
          onBlur={commit}
          placeholder="section-id"
        />
      </Field>
      <Field label="Inline style">
        <TextInput
          value={node.attrs?.style || ''}
          onChange={(e) => live('style', e.target.value)}
          onBlur={commit}
          placeholder="color: #111; padding: 2rem"
        />
      </Field>
    </div>
  )
}
