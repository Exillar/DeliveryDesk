export type Role = 'sales' | 'developer' | 'management'

export interface User {
  id: string
  name: string
  email: string
  role: Role
}

export interface Project {
  id: string
  name: string
  clientName: string
  description: string
  status: 'active' | 'on_hold' | 'completed' | 'cancelled'
  startDate: string
  expectedEndDate: string
  createdBy: string
  assignedDeveloper: string
}

export interface Requirement {
  id: string
  projectId: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  status: 'gathered' | 'confirmed' | 'in_progress' | 'done' | 'dropped'
  addedBy: string
}

export interface WeeklyLog {
  id: string
  projectId: string
  developerId: string
  weekNumber: number
  weekStartDate: string
  workDone: string
  workInProgress: string
  blockers: string
  completionPercent: number
}

export interface Blocker {
  id: string
  projectId: string
  weeklyLogId?: string
  title: string
  description: string
  isResolved: boolean
  raisedBy: string
  resolvedAt?: string
}

export type HealthStatus = 'healthy' | 'at_risk' | 'behind'

export interface Comment {
  id: string
  projectId: string
  userId: string
  text: string
  createdAt: string
}
