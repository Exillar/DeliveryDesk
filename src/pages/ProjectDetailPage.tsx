import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { Navbar } from '../components/shared/Navbar'
import { RoleGuard } from '../components/shared/RoleGuard'
import { ProjectStatusBadge } from '../components/shared/StatusBadge'
import { HealthBadge } from '../components/shared/HealthBadge'
import { CommentThread } from '../components/shared/CommentThread'
import { RequirementsTable } from '../components/sales/RequirementsTable'
import { AddRequirementForm } from '../components/sales/AddRequirementForm'
import { WeeklyTimeline } from '../components/developer/WeeklyTimeline'
import { WeeklyLogList } from '../components/developer/WeeklyLogList'
import { WeeklyLogForm } from '../components/developer/WeeklyLogForm'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import {
  mockProjects,
  mockRequirements,
  mockWeeklyLogs,
  mockBlockers,
  mockComments,
  mockUsers,
} from '../lib/mockData'
import type { Requirement, WeeklyLog, Blocker } from '../lib/types'
import { getUserById, getProjectWeekCount, getHealthScore, formatDate } from '../lib/utils'
import { CheckCircle, AlertTriangle } from 'lucide-react'

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const project = mockProjects.find((p) => p.id === id)

  const [requirements, setRequirements] = useState<Requirement[]>(
    mockRequirements.filter((r) => r.projectId === id)
  )
  const [logs, setLogs] = useState<WeeklyLog[]>(
    mockWeeklyLogs.filter((l) => l.projectId === id)
  )
  const [blockers, setBlockers] = useState<Blocker[]>(
    mockBlockers.filter((b) => b.projectId === id)
  )

  if (!project) return <Navigate to="/dashboard" replace />

  const developer = getUserById(mockUsers, project.assignedDeveloper)
  const salesUser = getUserById(mockUsers, project.createdBy)
  const weekCount = getProjectWeekCount(project.startDate, project.expectedEndDate)
  const health = getHealthScore(project, logs, blockers)
  const projectComments = mockComments.filter((c) => c.projectId === id)

  function handleAddRequirement(req: Requirement) {
    setRequirements((prev) => [...prev, req])
  }

  function handleAddLog(log: WeeklyLog) {
    setLogs((prev) => [...prev, log])
  }

  function handleMarkResolved(blockerId: string) {
    setBlockers((prev) =>
      prev.map((b) =>
        b.id === blockerId
          ? { ...b, isResolved: true, resolvedAt: new Date().toISOString().slice(0, 10) }
          : b
      )
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-5">

        {/* Header */}
        <div className="rounded-xl border border-gray-200 bg-white px-5 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{project.name}</h2>
              {project.description && (
                <p className="mt-1 text-sm text-gray-500 max-w-xl">{project.description}</p>
              )}
              <div className="mt-2 flex gap-4 text-xs text-gray-500">
                <span>Developer: <span className="font-medium text-gray-700">{developer?.name ?? '—'}</span></span>
                <span>Created by: <span className="font-medium text-gray-700">{salesUser?.name ?? '—'}</span></span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap sm:flex-col sm:items-end">
              <div className="flex items-center gap-2 flex-wrap">
                <ProjectStatusBadge status={project.status} />
                <HealthBadge status={health} />
              </div>
              <Badge variant="outline" className="text-xs text-gray-500 border-gray-200 font-normal">
                {formatDate(project.startDate)} → {formatDate(project.expectedEndDate)}
              </Badge>
            </div>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Left — Requirements */}
          <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-800">Requirements
                <span className="ml-2 text-xs font-normal text-gray-400">{requirements.length}</span>
              </h3>
              <RoleGuard allowed={['sales']}>
                <AddRequirementForm projectId={project.id} onAdd={handleAddRequirement} />
              </RoleGuard>
            </div>
            <div className="px-1 py-2 overflow-x-auto">
              <RequirementsTable requirements={requirements} />
            </div>
          </div>

          {/* Right — Weekly Progress */}
          <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <h3 className="text-sm font-semibold text-gray-800">Weekly Progress</h3>
              <RoleGuard allowed={['developer']}>
                <WeeklyLogForm projectId={project.id} onAdd={handleAddLog} />
              </RoleGuard>
            </div>
            <div className="p-4 space-y-4">
              <WeeklyTimeline weekCount={weekCount} logs={logs} />
              <WeeklyLogList logs={logs} />
            </div>
          </div>
        </div>

        {/* Blockers */}
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-800">Blockers</h3>
            {blockers.filter((b) => !b.isResolved).length > 0 && (
              <span className="text-xs text-red-600 font-medium">
                {blockers.filter((b) => !b.isResolved).length} open
              </span>
            )}
          </div>
          {blockers.length === 0 ? (
            <p className="px-4 py-6 text-sm text-gray-400 italic">No blockers reported.</p>
          ) : (
            <div className="divide-y divide-gray-100">
              {blockers.map((blocker) => {
                const raisedBy = getUserById(mockUsers, blocker.raisedBy)
                return (
                  <div key={blocker.id} className="px-4 py-4 flex items-start gap-3">
                    <div className="mt-0.5 shrink-0">
                      {blocker.isResolved
                        ? <CheckCircle className="size-4 text-green-500" />
                        : <AlertTriangle className="size-4 text-red-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={`text-sm font-semibold ${blocker.isResolved ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                          {blocker.title}
                        </p>
                        {!blocker.isResolved ? (
                          <Button variant="outline" size="sm" className="shrink-0 text-xs" onClick={() => handleMarkResolved(blocker.id)}>
                            Mark Resolved
                          </Button>
                        ) : (
                          <Badge variant="outline" className="shrink-0 text-xs text-green-600 border-green-200 bg-green-50">
                            Resolved{blocker.resolvedAt ? ` · ${formatDate(blocker.resolvedAt)}` : ''}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{blocker.description}</p>
                      <p className="text-xs text-gray-400 mt-1">Raised by {raisedBy?.name ?? blocker.raisedBy}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Discussion / Comments */}
        <CommentThread projectId={project.id} initialComments={projectComments} />

      </main>
    </div>
  )
}
