import { Badge } from '../ui/badge'
import type { Project, Requirement } from '../../lib/types'
import { cn } from '../../lib/utils'

type ProjectStatus = Project['status']
type RequirementStatus = Requirement['status']
type RequirementPriority = Requirement['priority']

const projectStatusStyles: Record<ProjectStatus, string> = {
  active: 'bg-green-100 text-green-700 border-green-200',
  on_hold: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  completed: 'bg-blue-100 text-blue-700 border-blue-200',
  cancelled: 'bg-red-100 text-red-700 border-red-200',
}

const projectStatusLabels: Record<ProjectStatus, string> = {
  active: 'Active',
  on_hold: 'On Hold',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

const reqStatusStyles: Record<RequirementStatus, string> = {
  gathered: 'bg-slate-100 text-slate-600 border-slate-200',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  in_progress: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  done: 'bg-green-100 text-green-700 border-green-200',
  dropped: 'bg-red-100 text-red-700 border-red-200',
}

const reqStatusLabels: Record<RequirementStatus, string> = {
  gathered: 'Gathered',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  done: 'Done',
  dropped: 'Dropped',
}

const priorityStyles: Record<RequirementPriority, string> = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-orange-100 text-orange-700 border-orange-200',
  low: 'bg-slate-100 text-slate-600 border-slate-200',
}

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn('font-medium', projectStatusStyles[status])}
    >
      {projectStatusLabels[status]}
    </Badge>
  )
}

export function RequirementStatusBadge({ status }: { status: RequirementStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn('font-medium', reqStatusStyles[status])}
    >
      {reqStatusLabels[status]}
    </Badge>
  )
}

export function PriorityBadge({ priority }: { priority: RequirementPriority }) {
  return (
    <Badge
      variant="outline"
      className={cn('font-medium capitalize', priorityStyles[priority])}
    >
      {priority}
    </Badge>
  )
}
