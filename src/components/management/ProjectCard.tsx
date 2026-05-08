import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/button'
import { ProgressBar } from '../shared/ProgressBar'
import { ProjectStatusBadge } from '../shared/StatusBadge'
import { HealthBadge } from '../shared/HealthBadge'
import type { Project, Requirement, Blocker, WeeklyLog } from '../../lib/types'
import { getUserById, getHealthScore } from '../../lib/utils'
import { mockUsers, mockWeeklyLogs } from '../../lib/mockData'
import { AlertTriangle } from 'lucide-react'

interface ProjectCardProps {
  project: Project
  requirements: Requirement[]
  blockers: Blocker[]
  completionPercent: number
}

export function ManagementProjectCard({
  project,
  requirements,
  blockers,
  completionPercent,
}: ProjectCardProps) {
  const navigate = useNavigate()
  const developer = getUserById(mockUsers, project.assignedDeveloper)
  const doneCount = requirements.filter((r) => r.status === 'done').length
  const hasOpenBlocker = blockers.some((b) => !b.isResolved)
  const health = getHealthScore(project, mockWeeklyLogs as WeeklyLog[], blockers)

  return (
    <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-gray-900">{project.clientName}</p>
            <p className="text-xs text-gray-500 mt-0.5">{project.name}</p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {hasOpenBlocker && <AlertTriangle className="size-3.5 text-red-500" />}
            <ProjectStatusBadge status={project.status} />
          </div>
        </div>
      </div>

      <div className="px-4 py-3 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <HealthBadge status={health} />
          <span className="text-xs font-medium text-gray-600">{doneCount} / {requirements.length} reqs done</span>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500">{developer?.name ?? '—'}</span>
            <span className="text-xs text-gray-500">{completionPercent}%</span>
          </div>
          <ProgressBar percent={completionPercent} showLabel={false} />
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full"
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          View Project
        </Button>
      </div>
    </div>
  )
}
