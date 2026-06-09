import { useLang } from '../i18n.jsx'

const DOT_COLORS = {
  1: 'bg-faint',
  2: 'bg-gold',
  3: 'bg-sky-500',
  4: 'bg-clay',
  5: 'bg-moss',
}

export default function StageBadge({ stage }) {
  const { stages } = useLang()
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-mute bg-white border border-line px-2.5 py-1 rounded-full whitespace-nowrap">
      <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[stage] || DOT_COLORS[1]}`} />
      {stages[stage - 1] || '—'}
    </span>
  )
}
