import { useState } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { Button } from '../ui/button'
import type { Blocker, Project } from '../../lib/types'

interface BlockerAlertProps {
  blockers: Blocker[]
  projects: Project[]
}

export function BlockerAlert({ blockers, projects }: BlockerAlertProps) {
  const [dismissed, setDismissed] = useState(false)
  const open = blockers.filter((b) => !b.isResolved)

  if (open.length === 0 || dismissed) return null

  function getProjectName(projectId: string) {
    return projects.find((p) => p.id === projectId)?.clientName ?? projectId
  }

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3">
      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-red-500" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-red-700">
          {open.length} open blocker{open.length > 1 ? 's' : ''} require attention
        </p>
        <ul className="mt-1 space-y-0.5">
          {open.map((b) => (
            <li key={b.id} className="text-xs text-red-600">
              <span className="font-medium">{getProjectName(b.projectId)}:</span> {b.title}
            </li>
          ))}
        </ul>
      </div>
      <Button
        variant="ghost"
        size="icon-sm"
        className="shrink-0 text-red-400 hover:text-red-600 hover:bg-red-100"
        onClick={() => setDismissed(true)}
      >
        <X className="size-3.5" />
        <span className="sr-only">Dismiss</span>
      </Button>
    </div>
  )
}
