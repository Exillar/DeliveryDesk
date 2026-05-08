import type { WeeklyLog } from '../../lib/types'
import { ProgressBar } from '../shared/ProgressBar'
import { formatDate } from '../../lib/utils'

export function WeeklyLogList({ logs }: { logs: WeeklyLog[] }) {
  if (logs.length === 0) {
    return <p className="text-sm text-gray-400 italic py-2">No weekly logs yet.</p>
  }

  const sorted = [...logs].sort((a, b) => a.weekNumber - b.weekNumber)

  return (
    <div className="space-y-4">
      {sorted.map((log) => (
        <div key={log.id} className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-gray-800">Week {log.weekNumber}</span>
            <span className="text-xs text-gray-400">{formatDate(log.weekStartDate)}</span>
          </div>
          <ProgressBar percent={log.completionPercent} className="mb-3" />
          <div className="space-y-2">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">Work Done</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{log.workDone}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-0.5">In Progress</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{log.workInProgress}</p>
            </div>
            {log.blockers && (
              <div>
                <p className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-0.5">Blockers</p>
                <p className="text-sm text-red-700 whitespace-pre-wrap">{log.blockers}</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
