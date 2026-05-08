import type { HealthStatus } from '../../lib/types'
import { cn } from '../../lib/utils'

const config: Record<HealthStatus, { label: string; dot: string; pill: string }> = {
  healthy:  { label: 'Healthy',  dot: 'bg-green-500',  pill: 'bg-green-50 text-green-700 border-green-200' },
  at_risk:  { label: 'At Risk',  dot: 'bg-yellow-500', pill: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
  behind:   { label: 'Behind',   dot: 'bg-red-500',    pill: 'bg-red-50 text-red-700 border-red-200' },
}

export function HealthBadge({ status }: { status: HealthStatus }) {
  const { label, dot, pill } = config[status]
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium', pill)}>
      <span className={cn('size-1.5 rounded-full', dot)} />
      {label}
    </span>
  )
}
