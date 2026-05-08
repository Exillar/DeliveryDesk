import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { User, WeeklyLog, Project, Blocker, HealthStatus } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getProgressColor(percent: number): string {
  if (percent >= 70) return 'bg-green-500'
  if (percent >= 40) return 'bg-yellow-500'
  return 'bg-red-500'
}

export function getProgressTextColor(percent: number): string {
  if (percent >= 70) return 'text-green-600'
  if (percent >= 40) return 'text-yellow-600'
  return 'text-red-600'
}

export function getUserById(users: User[], id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function getLatestLog(logs: WeeklyLog[], projectId: string): WeeklyLog | undefined {
  const projectLogs = logs.filter((l) => l.projectId === projectId)
  if (projectLogs.length === 0) return undefined
  return projectLogs.reduce((latest, log) =>
    log.weekNumber > latest.weekNumber ? log : latest
  )
}

export function getProjectWeekCount(startDate: string, expectedEndDate: string): number {
  const start = new Date(startDate)
  const end = new Date(expectedEndDate)
  const msPerWeek = 7 * 24 * 60 * 60 * 1000
  return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / msPerWeek))
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days}d ago`
  return formatDate(dateStr)
}

export function getHealthScore(
  project: Project,
  logs: WeeklyLog[],
  blockers: Blocker[]
): HealthStatus {
  const now = Date.now()
  const start = new Date(project.startDate).getTime()
  const end = new Date(project.expectedEndDate).getTime()
  const total = end - start
  const timePercent = total > 0 ? Math.min(100, ((now - start) / total) * 100) : 100

  const projectLogs = logs.filter((l) => l.projectId === project.id)
  const latest = projectLogs.length
    ? projectLogs.reduce((a, b) => (b.weekNumber > a.weekNumber ? b : a))
    : null
  const completion = latest?.completionPercent ?? 0

  const hasOpenBlocker = blockers.some((b) => b.projectId === project.id && !b.isResolved)

  if (hasOpenBlocker || completion < timePercent - 30) return 'behind'
  if (completion < timePercent - 10) return 'at_risk'
  return 'healthy'
}
