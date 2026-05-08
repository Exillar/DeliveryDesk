import type { User, Project, Requirement, WeeklyLog, Blocker, Comment } from './types'

export function addProject(project: Project) {
  mockProjects.push(project)
}

export const mockUsers: User[] = [
  { id: 'u1', name: 'Riya Shah', email: 'riya@deliverdesk.io', role: 'sales' },
  { id: 'u2', name: 'Harsh Patel', email: 'harsh@deliverdesk.io', role: 'developer' },
  { id: 'u3', name: 'Ankit Mehta', email: 'ankit@deliverdesk.io', role: 'management' },
]

export const mockProjects: Project[] = [
  {
    id: 'p1',
    name: 'Zenco Retail Platform',
    clientName: 'Zenco Retail',
    description: 'End-to-end e-commerce platform with payment integration and inventory management for Zenco Retail.',
    status: 'active',
    startDate: '2026-04-14',
    expectedEndDate: '2026-05-05',
    createdBy: 'u1',
    assignedDeveloper: 'u2',
  },
  {
    id: 'p2',
    name: 'BlueStar Logistics Dashboard',
    clientName: 'BlueStar Logistics',
    description: 'Real-time fleet tracking and delivery management dashboard for BlueStar Logistics operations.',
    status: 'active',
    startDate: '2026-04-21',
    expectedEndDate: '2026-05-05',
    createdBy: 'u1',
    assignedDeveloper: 'u2',
  },
]

export const mockRequirements: Requirement[] = [
  // Zenco Retail — 5 rows, mixed statuses
  {
    id: 'r1',
    projectId: 'p1',
    title: 'User Authentication',
    description: 'Login, registration and password reset flows with JWT tokens.',
    priority: 'high',
    status: 'done',
    addedBy: 'u1',
  },
  {
    id: 'r2',
    projectId: 'p1',
    title: 'Product Catalogue',
    description: 'Browsable product listing with filters by category, price and availability.',
    priority: 'high',
    status: 'in_progress',
    addedBy: 'u1',
  },
  {
    id: 'r3',
    projectId: 'p1',
    title: 'Payment Gateway Integration',
    description: 'Integrate Razorpay for checkout; support UPI, cards and net banking.',
    priority: 'high',
    status: 'in_progress',
    addedBy: 'u1',
  },
  {
    id: 'r4',
    projectId: 'p1',
    title: 'Inventory Management',
    description: 'Admin panel to add, update and remove stock. Low-stock alerts via email.',
    priority: 'medium',
    status: 'confirmed',
    addedBy: 'u1',
  },
  {
    id: 'r5',
    projectId: 'p1',
    title: 'Order Tracking',
    description: 'Customer-facing order status page with real-time updates.',
    priority: 'low',
    status: 'gathered',
    addedBy: 'u1',
  },

  // BlueStar Logistics — 3 rows, all confirmed
  {
    id: 'r6',
    projectId: 'p2',
    title: 'Live Fleet Map',
    description: 'Real-time map view showing all active delivery vehicles using GPS data.',
    priority: 'high',
    status: 'confirmed',
    addedBy: 'u1',
  },
  {
    id: 'r7',
    projectId: 'p2',
    title: 'Delivery Assignment',
    description: 'Assign and reassign deliveries to drivers from the dispatcher console.',
    priority: 'high',
    status: 'confirmed',
    addedBy: 'u1',
  },
  {
    id: 'r8',
    projectId: 'p2',
    title: 'Driver Performance Report',
    description: 'Weekly report showing on-time delivery rate, distance covered per driver.',
    priority: 'medium',
    status: 'confirmed',
    addedBy: 'u1',
  },
]

export const mockWeeklyLogs: WeeklyLog[] = [
  // Zenco Retail — week 1 (30%) and week 2 (65%)
  {
    id: 'wl1',
    projectId: 'p1',
    developerId: 'u2',
    weekNumber: 1,
    weekStartDate: '2026-04-14',
    workDone: 'Set up project boilerplate, configured CI/CD pipeline, implemented user authentication with JWT and completed login/registration UI.',
    workInProgress: 'Starting product catalogue API and admin panel scaffolding.',
    blockers: '',
    completionPercent: 30,
  },
  {
    id: 'wl2',
    projectId: 'p1',
    developerId: 'u2',
    weekNumber: 2,
    weekStartDate: '2026-04-21',
    workDone: 'Completed product catalogue with filters, built admin inventory panel, started Razorpay integration.',
    workInProgress: 'Razorpay sandbox integration — hitting intermittent 502 errors on payment confirmation endpoint.',
    blockers: 'Third-party payment API returning 502 on sandbox. Cannot complete payment flow testing until resolved.',
    completionPercent: 65,
  },

  // BlueStar Logistics — week 1 (50%)
  {
    id: 'wl3',
    projectId: 'p2',
    developerId: 'u2',
    weekNumber: 1,
    weekStartDate: '2026-04-21',
    workDone: 'Set up React dashboard skeleton, integrated Mapbox for fleet map, built live vehicle marker layer with mock GPS feed.',
    workInProgress: 'Delivery assignment module and dispatcher console UI.',
    blockers: '',
    completionPercent: 50,
  },
]

export const mockBlockers: Blocker[] = [
  {
    id: 'b1',
    projectId: 'p1',
    weeklyLogId: 'wl2',
    title: 'Third-party payment API returning 502 on sandbox',
    description: 'Razorpay sandbox consistently returns 502 Bad Gateway on the payment confirmation webhook endpoint. All other endpoints work. Raised a support ticket with Razorpay (Ticket #RZP-88241). No ETA from them yet.',
    isResolved: false,
    raisedBy: 'u2',
    resolvedAt: undefined,
  },
]

export const mockComments: Comment[] = [
  {
    id: 'c1',
    projectId: 'p1',
    userId: 'u1',
    text: 'Client confirmed BNPL support is needed for the payment gateway. Can we get an ETA on the Razorpay issue?',
    createdAt: '2026-04-28T10:30:00Z',
  },
  {
    id: 'c2',
    projectId: 'p1',
    userId: 'u2',
    text: 'Raised support ticket with Razorpay (#RZP-88241). Their team is investigating — expecting a fix by end of this week.',
    createdAt: '2026-04-29T14:15:00Z',
  },
  {
    id: 'c3',
    projectId: 'p1',
    userId: 'u3',
    text: 'Keep me posted. If not resolved by Friday we may need to evaluate an alternative payment gateway.',
    createdAt: '2026-04-29T16:00:00Z',
  },
  {
    id: 'c4',
    projectId: 'p2',
    userId: 'u2',
    text: 'Mapbox integration is live on staging. Real GPS feed integration starts this week alongside the delivery assignment module.',
    createdAt: '2026-04-25T09:00:00Z',
  },
]

export function addComment(comment: Comment) {
  mockComments.push(comment)
}
