import { useLang } from '../i18n.jsx'

export default function PipelineTracker({ currentStage }) {
  const { stages } = useLang()
  return (
    <div className="py-4 overflow-x-auto">
      <div className="flex items-center w-full min-w-[560px] px-2">
        {stages.map((name, index) => {
          const num = index + 1
          const done = num < currentStage
          const active = num === currentStage
          return (
            <div key={name} className="contents">
              <div className="flex flex-col items-center flex-1 relative">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs z-10 transition-colors ${
                    done
                      ? 'bg-ink text-paper'
                      : active
                        ? 'bg-clay text-white'
                        : 'bg-white border border-line text-faint'
                  }`}
                >
                  {done ? '✓' : num}
                </div>
                <div
                  className={`text-xs mt-2 text-center whitespace-nowrap ${
                    active ? 'text-ink font-medium' : done ? 'text-mute' : 'text-faint'
                  }`}
                >
                  {name}
                </div>
              </div>
              {index < stages.length - 1 && (
                <div className={`h-px flex-1 -mt-6 ${done ? 'bg-ink' : 'bg-line'}`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
