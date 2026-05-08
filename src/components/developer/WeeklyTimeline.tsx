import { ProgressBar } from '../shared/ProgressBar'
import type { WeeklyLog } from '../../lib/types'
import { cn } from '../../lib/utils'

interface WeeklyTimelineProps {
  weekCount: number
  logs: WeeklyLog[]
}

export function WeeklyTimeline({ weekCount, logs }: WeeklyTimelineProps) {
  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(weekCount, 4)}, minmax(0, 1fr))` }}>
      {Array.from({ length: weekCount }, (_, i) => i + 1).map((week) => {
        const log = logs.find((l) => l.weekNumber === week)
        return (
          <div
            key={week}
            className={cn(
              'rounded-lg p-3 border',
              log ? 'border-gray-200 bg-white' : 'border-dashed border-gray-300 bg-gray-50'
            )}
          >
            <p className="text-xs font-semibold text-gray-500 mb-2">Week {week}</p>
            {log ? (
              <ProgressBar percent={log.completionPercent} />
            ) : (
              <p className="text-xs text-gray-400 italic">No log</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
