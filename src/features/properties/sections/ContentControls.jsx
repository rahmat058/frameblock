import { Field, TextInput, TextArea, SelectInput } from '@/components/ui/Field'
import { useBuilderStore } from '@/store/builderStore'
import { cn } from '@/lib/cn'

const live = (id, patch) => useBuilderStore.getState().updateNode(id, patch, { transient: true })
const commit = () => useBuilderStore.getState().commitTransient()

export default function ContentControls({ node }) {
  const id = node.id

  if (node.kind === 'block') {
    return (
      <div className="space-y-2">
        <p className="rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] leading-4 text-amber-800">
          Double-click any text on the canvas to edit it inline. You can also edit the full block
          HTML below.
        </p>
        <Field label="Block HTML">
          <TextArea
            rows={7}
            value={node.html || ''}
            onChange={(e) => live(id, { html: e.target.value })}
            onBlur={commit}
            className="font-mono text-[10px] leading-relaxed"
            spellCheck={false}
          />
        </Field>
      </div>
    )
  }

  const fields = []

  if (!node.isContainer && !node.isSelfClosing) {
    fields.push(
      <Field key="content" label={node.rawContent ? 'HTML content' : 'Text / HTML'}>
        <TextArea
          rows={4}
          value={node.content || ''}
          onChange={(e) => live(id, { content: e.target.value })}
          onBlur={commit}
        />
      </Field>,
    )
  }

  if (node.tag === 'img') {
    fields.push(
      <Field key="src" label="Image URL">
        <TextInput
          value={node.attrs?.src || ''}
          onChange={(e) => live(id, { attrs: { src: e.target.value } })}
          onBlur={commit}
          placeholder="https://…"
        />
      </Field>,
      <Field key="alt" label="Alt text">
        <TextInput
          value={node.attrs?.alt || ''}
          onChange={(e) => live(id, { attrs: { alt: e.target.value } })}
          onBlur={commit}
          placeholder="Describe the image"
        />
      </Field>,
    )
  }

  if (node.tag === 'a') {
    fields.push(
      <Field key="href" label="Link URL (href)">
        <TextInput
          value={node.attrs?.href || ''}
          onChange={(e) => live(id, { attrs: { href: e.target.value } })}
          onBlur={commit}
          placeholder="#"
        />
      </Field>,
      <Field key="target" label="Open in">
        <SelectInput
          value={node.attrs?.target || ''}
          onChange={(e) =>
            useBuilderStore.getState().updateNode(id, { attrs: { target: e.target.value } })
          }
        >
          <option value="">Same tab</option>
          <option value="_blank">New tab</option>
        </SelectInput>
      </Field>,
    )
  }

  if (!fields.length) {
    return (
      <p className={cn('text-[11px] leading-4 text-slate-500')}>
        This container has no direct text content. Add child elements, or use the Classes,
        Typography and Spacing sections below.
      </p>
    )
  }

  return <div className="space-y-2.5">{fields}</div>
}
