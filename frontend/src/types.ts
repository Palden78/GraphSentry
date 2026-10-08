export type LoginCredentials = {
  email: string
  password: string
}

export type UserRole = 'ADMIN' | 'ANALYST' | 'AUDITOR'

export type AuthenticatedUser = {
  id: string
  name: string
  email: string
  role: UserRole
  initials: string
}

export type DashboardMetric = {
  label: string
  value: string
  detail: string
  trend: string
  tone: MetricTone
  icon: string
}

export type MetricTone = 'critical' | 'warning' | 'positive' | 'neutral'

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export type FindingStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'FALSE_POSITIVE'

export type Environment = 'Production' | 'Staging' | 'Development'

export type DashboardFinding = {
  id: string
  cveId: string
  assetName: string
  environment: Environment
  severity: Severity
  cvssScore: number
  status: FindingStatus
  assignee: string | null
  updatedAt: string
}

export type ActivityItem = {
  id: string
  initials: string
  text: string
  time: string
}

export type TriageSummary = {
  open: number
  inProgress: number
  resolvedThisWeek: number
  criticalUnassigned: number
  activeAnalystInitials: string[]
  totalActiveAnalysts: number
}

export type EnvironmentRisk = {
  environment: Environment
  assetCount: number
  exposurePercentage: number
  risk: 'High' | 'Medium' | 'Low'
}
