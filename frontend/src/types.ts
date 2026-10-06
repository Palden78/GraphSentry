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

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export type FindingStatus =
  | 'OPEN'
  | 'IN_PROGRESS'
  | 'RESOLVED'
  | 'FALSE_POSITIVE'

export type DashboardFinding = {
  id: string
  cveId: string
  assetName: string
  environment: 'Production' | 'Staging' | 'Development'
  severity: Severity
  cvssScore: number
  status: FindingStatus
  assignee: string | null
  updatedAt: string
}
