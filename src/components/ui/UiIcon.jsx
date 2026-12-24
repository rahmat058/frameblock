import { UI_ICONS } from '@/lib/uiIcons'

export default function UiIcon({ name, className }) {
  const Icon = UI_ICONS[name] || UI_ICONS.Square
  return <Icon className={className} aria-hidden="true" />
}
