import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Navbar } from '../components/shared/Navbar'
import { DashboardStats } from '../components/management/DashboardStats'
import { ManagementProjectCard } from '../components/management/ProjectCard'
import { BlockerAlert } from '../components/management/BlockerAlert'
import { HealthBadge } from '../components/shared/HealthBadge'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { ProgressBar } from '../components/shared/ProgressBar'
import { ProjectStatusBadge } from '../components/shared/StatusBadge'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { Textarea } from '../components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import {
  mockProjects, mockRequirements, mockWeeklyLogs, mockBlockers, mockUsers, addProject,
} from '../lib/mockData'
import type { Project, WeeklyLog, Blocker } from '../lib/types'
import { getUserById, getLatestLog, getProjectWeekCount, getHealthScore } from '../lib/utils'
import { AlertTriangle, Plus } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()
  if (!user) return null
  if (user.role === 'sales') return <SalesDashboard />
  if (user.role === 'developer') return <DeveloperDashboard />
  return <ManagementDashboard />
}

// ─── Shared field wrapper ─────────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-600">{label}</label>
      {children}
    </div>
  )
}

// ─── Sales Dashboard ──────────────────────────────────────────────────────────
function SalesDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([...mockProjects])
  const [requirements] = useState(mockRequirements)

  const myProjects = projects.filter((p) => p.createdBy === user!.id)
  const myReqs = requirements.filter((r) => myProjects.some((p) => p.id === r.projectId))
  const pending = myReqs.filter((r) => r.status === 'gathered' || r.status === 'confirmed').length

  const [open, setOpen] = useState(false)
  const [formName, setFormName] = useState('')
  const [formClient, setFormClient] = useState('')
  const [formDesc, setFormDesc] = useState('')
  const [formStart, setFormStart] = useState('')
  const [formEnd, setFormEnd] = useState('')
  const [formDev, setFormDev] = useState('')

  const developers = mockUsers.filter((u) => u.role === 'developer')

  function resetForm() {
    setFormName(''); setFormClient(''); setFormDesc('')
    setFormStart(''); setFormEnd(''); setFormDev('')
  }

  function handleNewProject() {
    if (!formName || !formClient || !formStart || !formEnd || !formDev) return
    const p: Project = {
      id: `p${Date.now()}`,
      name: formName,
      clientName: formClient,
      description: formDesc,
      status: 'active',
      startDate: formStart,
      expectedEndDate: formEnd,
      createdBy: user!.id,
      assignedDeveloper: formDev,
    }
    addProject(p)
    setProjects((prev) => [...prev, p])
    setOpen(false)
    resetForm()
    navigate(`/projects/${p.id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Sales Dashboard</h2>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) resetForm() }}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="size-3.5" />New Project</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader><DialogTitle>New Project</DialogTitle></DialogHeader>
              <div className="flex flex-col gap-4 py-1">
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Project Name">
                    <Input placeholder="e.g. Retail Platform" value={formName} onChange={(e) => setFormName(e.target.value)} />
                  </Field>
                  <Field label="Client Name">
                    <Input placeholder="e.g. Zenco Retail" value={formClient} onChange={(e) => setFormClient(e.target.value)} />
                  </Field>
                </div>
                <Field label="Description">
                  <Textarea placeholder="Brief project overview…" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} className="resize-none min-h-[70px]" />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Start Date">
                    <Input type="date" value={formStart} onChange={(e) => setFormStart(e.target.value)} />
                  </Field>
                  <Field label="Expected End Date">
                    <Input type="date" value={formEnd} onChange={(e) => setFormEnd(e.target.value)} />
                  </Field>
                </div>
                <Field label="Assign Developer">
                  <Select onValueChange={setFormDev}>
                    <SelectTrigger className="w-full"><SelectValue placeholder="Select developer" /></SelectTrigger>
                    <SelectContent>
                      {developers.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => { setOpen(false); resetForm() }}>Cancel</Button>
                <Button onClick={handleNewProject} disabled={!formName || !formClient || !formStart || !formEnd || !formDev}>
                  Create Project
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <DashboardStats stats={[
          { label: 'Projects Created', value: myProjects.length, accent: 'default' },
          { label: 'Requirements Added', value: myReqs.length, accent: 'default' },
          { label: 'Requirements Pending', value: pending, accent: pending > 0 ? 'yellow' : 'green' },
        ]} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {myProjects.map((project) => {
            const dev = getUserById(mockUsers, project.assignedDeveloper)
            const health = getHealthScore(project, mockWeeklyLogs, mockBlockers.filter((b) => b.projectId === project.id))
            return (
              <Card key={project.id} className="bg-white">
                <CardHeader className="border-b pb-3">
                  <CardTitle className="text-sm font-semibold">{project.clientName}</CardTitle>
                  <p className="text-xs text-gray-500">{project.name}</p>
                </CardHeader>
                <CardContent className="pt-3 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <ProjectStatusBadge status={project.status} />
                    <HealthBadge status={health} />
                  </div>
                  <p className="text-xs text-gray-500">Developer: <span className="text-gray-700 font-medium">{dev?.name ?? '—'}</span></p>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => navigate(`/projects/${project.id}`)}>
                    View Project
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}

// ─── Developer Dashboard ──────────────────────────────────────────────────────
function DeveloperDashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [logs, setLogs] = useState<WeeklyLog[]>(mockWeeklyLogs)
  const [blockers] = useState<Blocker[]>(mockBlockers)

  const myProjects = mockProjects.filter((p) => p.assignedDeveloper === user!.id)
  const myBlockers = blockers.filter((b) => myProjects.some((p) => p.id === b.projectId) && !b.isResolved)
  const allLogs = logs.filter((l) => myProjects.some((p) => p.id === l.projectId))
  const avgCompletion = allLogs.length
    ? Math.round(allLogs.reduce((sum, l) => sum + l.completionPercent, 0) / allLogs.length)
    : 0

  const todayStr = new Date().toISOString().slice(0, 10)
  const [dialogProject, setDialogProject] = useState<string | null>(null)
  const [logWeek, setLogWeek] = useState('')
  const [logDone, setLogDone] = useState('')
  const [logInProgress, setLogInProgress] = useState('')
  const [logBlockers, setLogBlockers] = useState('')
  const [logPercent, setLogPercent] = useState('')

  function resetLogForm() {
    setLogWeek(''); setLogDone(''); setLogInProgress(''); setLogBlockers(''); setLogPercent('')
  }

  function handleAddLog() {
    if (!dialogProject || !logWeek || !logDone || !logInProgress || !logPercent) return
    setLogs((prev) => [...prev, {
      id: `wl${Date.now()}`,
      projectId: dialogProject,
      developerId: user!.id,
      weekNumber: parseInt(logWeek, 10),
      weekStartDate: todayStr,
      workDone: logDone,
      workInProgress: logInProgress,
      blockers: logBlockers,
      completionPercent: Math.min(100, Math.max(0, parseInt(logPercent, 10))),
    }])
    setDialogProject(null)
    resetLogForm()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <h2 className="text-lg font-semibold text-gray-900">Developer Dashboard</h2>

        <DashboardStats stats={[
          { label: 'Projects Assigned', value: myProjects.length, accent: 'default' },
          { label: 'Avg Completion', value: `${avgCompletion}%`, accent: avgCompletion >= 70 ? 'green' : avgCompletion >= 40 ? 'yellow' : 'red' },
          { label: 'Open Blockers', value: myBlockers.length, accent: myBlockers.length > 0 ? 'red' : 'green' },
        ]} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {myProjects.map((project) => {
            const latest = getLatestLog(logs, project.id)
            const currentWeek = getProjectWeekCount(project.startDate, todayStr)
            const hasLogThisWeek = logs.some((l) => l.projectId === project.id && l.weekNumber === currentWeek)
            const health = getHealthScore(project, logs, blockers.filter((b) => b.projectId === project.id))

            return (
              <Card key={project.id} className="bg-white">
                {!hasLogThisWeek && (
                  <div className="rounded-t-xl bg-yellow-50 border-b border-yellow-200 px-4 py-2 flex items-center gap-2">
                    <AlertTriangle className="size-3.5 text-yellow-600" />
                    <span className="text-xs text-yellow-700 font-medium">No log for current week</span>
                  </div>
                )}
                <CardHeader className="border-b pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-sm font-semibold">{project.clientName}</CardTitle>
                      <p className="text-xs text-gray-500 mt-0.5">{project.name}</p>
                    </div>
                    <HealthBadge status={health} />
                  </div>
                </CardHeader>
                <CardContent className="pt-3 flex flex-col gap-3">
                  {latest ? (
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <p className="font-medium text-gray-700">Week {latest.weekNumber} summary</p>
                      <p className="line-clamp-2">{latest.workDone}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 italic">No logs yet.</p>
                  )}
                  <ProgressBar percent={latest?.completionPercent ?? 0} />
                  <div className="flex gap-2">
                    <Dialog
                      open={dialogProject === project.id}
                      onOpenChange={(o) => { if (!o) { setDialogProject(null); resetLogForm() } }}
                    >
                      <DialogTrigger asChild>
                        <Button size="sm" className="flex-1" onClick={() => setDialogProject(project.id)}>
                          Add Weekly Log
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Weekly Log — {project.clientName}</DialogTitle>
                        </DialogHeader>
                        <div className="flex flex-col gap-4 py-1">
                          <div className="grid grid-cols-2 gap-3">
                            <Field label="Week Number">
                              <Select onValueChange={setLogWeek} value={logWeek}>
                                <SelectTrigger className="w-full"><SelectValue placeholder="Select week" /></SelectTrigger>
                                <SelectContent>
                                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                                    <SelectItem key={n} value={String(n)}>Week {n}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </Field>
                            <Field label="Completion %">
                              <Input type="number" placeholder="e.g. 65" value={logPercent} onChange={(e) => setLogPercent(e.target.value)} min={0} max={100} />
                            </Field>
                          </div>
                          <Field label="Work Done This Week">
                            <Textarea placeholder="Summarise what was completed…" value={logDone} onChange={(e) => setLogDone(e.target.value)} className="min-h-[80px] resize-none" />
                          </Field>
                          <Field label="Work In Progress">
                            <Textarea placeholder="What is currently being worked on…" value={logInProgress} onChange={(e) => setLogInProgress(e.target.value)} className="min-h-[80px] resize-none" />
                          </Field>
                          <Field label="Blockers (optional)">
                            <Textarea placeholder="Any blockers holding up progress…" value={logBlockers} onChange={(e) => setLogBlockers(e.target.value)} className="min-h-[60px] resize-none" />
                          </Field>
                        </div>
                        <DialogFooter className="gap-2">
                          <Button variant="outline" onClick={() => { setDialogProject(null); resetLogForm() }}>Cancel</Button>
                          <Button onClick={handleAddLog} disabled={!logWeek || !logDone || !logInProgress || !logPercent}>
                            Submit Log
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" size="sm" onClick={() => navigate(`/projects/${project.id}`)}>View</Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  )
}

// ─── Management Dashboard ─────────────────────────────────────────────────────
function ManagementDashboard() {
  const navigate = useNavigate()
  const activeProjects = mockProjects.filter((p) => p.status === 'active')
  const allLogs = mockWeeklyLogs
  const avgCompletion = allLogs.length
    ? Math.round(allLogs.reduce((sum, l) => sum + l.completionPercent, 0) / allLogs.length)
    : 0
  const openBlockers = mockBlockers.filter((b) => !b.isResolved).length
  const pendingReqs = mockRequirements.filter((r) => r.status === 'gathered' || r.status === 'confirmed').length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <h2 className="text-lg font-semibold text-gray-900">Management Dashboard</h2>

        <BlockerAlert blockers={mockBlockers} projects={mockProjects} />

        <DashboardStats stats={[
          { label: 'Active Projects', value: activeProjects.length, accent: 'default' },
          { label: 'Avg Completion', value: `${avgCompletion}%`, accent: avgCompletion >= 70 ? 'green' : avgCompletion >= 40 ? 'yellow' : 'red' },
          { label: 'Open Blockers', value: openBlockers, accent: openBlockers > 0 ? 'red' : 'green' },
          { label: 'Reqs Pending', value: pendingReqs, accent: pendingReqs > 3 ? 'yellow' : 'default' },
        ]} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeProjects.map((project) => {
            const reqs = mockRequirements.filter((r) => r.projectId === project.id)
            const blockers = mockBlockers.filter((b) => b.projectId === project.id)
            const projectLogs = mockWeeklyLogs.filter((l) => l.projectId === project.id)
            const latest = projectLogs.length
              ? projectLogs.reduce((a, b) => (b.weekNumber > a.weekNumber ? b : a))
              : null
            return (
              <div key={project.id} onClick={() => navigate(`/projects/${project.id}`)} className="cursor-pointer">
                <ManagementProjectCard
                  project={project}
                  requirements={reqs}
                  blockers={blockers}
                  completionPercent={latest?.completionPercent ?? 0}
                />
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
