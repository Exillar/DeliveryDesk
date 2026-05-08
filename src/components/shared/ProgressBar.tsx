import { cn, getProgressColor, getProgressTextColor } from '../../lib/utils'

interface ProgressBarProps {
  percent: number
  showLabel?: boolean
  className?: string
}

export function ProgressBar({ percent, showLabel = true, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, percent))

  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-center justify-between mb-1">
        {showLabel && (
          <span className={cn('text-xs font-semibold', getProgressTextColor(clamped))}>
            {clamped}%
          </span>
        )}
      </div>
      <div className="h-1.5 w-full rounded-full bg-gray-200">
        <div
          className={cn('h-1.5 rounded-full transition-all', getProgressColor(clamped))}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
