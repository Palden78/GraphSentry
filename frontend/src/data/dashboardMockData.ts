import type {
  ActivityItem,
  AuthenticatedUser,
  DashboardFinding,
  DashboardMetric,
  EnvironmentRisk,
  TriageSummary,
} from '../types'

export const currentUser: AuthenticatedUser = {
  id: 'user-001',
  name: 'Ava Chen',
  email: 'ava.chen@graphsentry.dev',
  role: 'ADMIN',
  initials: 'AC',
}
export const dashboardMetrics: DashboardMetric[] = [
  {
    label: 'Critical findings',
    value: '23',
    detail: '4 added this week',
    trend: '+4',
    tone: 'critical',
    icon: 'M12 3 3.5 19h17L12 3Zm0 5v5m0 3h.01',
  },
  {
    label: 'Exposed assets',
    value: '7',
    detail: 'of 184 total assets',
    trend: '3.8%',
    tone: 'warning',
    icon: 'M4 6h16v5H4V6Zm0 7h16v5H4v-5ZM7 8.5h.01M7 15.5h.01',
  },
  {
    label: 'Remediation rate',
    value: '68%',
    detail: '30-day rolling average',
    trend: '+8%',
    tone: 'positive',
    icon: 'm4 14 4-4 4 3 7-8m0 0v5m0-5h-5',
  },
  {
    label: 'Unassigned',
    value: '12',
    detail: 'Waiting in triage queue',
    trend: 'Needs review',
    tone: 'neutral',
    icon: 'M16 20v-1.5c0-2-1.8-3.5-4-3.5H6c-2.2 0-4 1.5-4 3.5V20m7-8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-5v6m3-3h-6',
  },
]
export const priorityFindings: DashboardFinding[] = [
  {
    id: 'finding-001',
    cveId: 'CVE-2024-3094',
    assetName: 'production-build-01',
    environment: 'Production',
    severity: 'CRITICAL',
    cvssScore: 10,
    status: 'OPEN',
    assignee: null,
    updatedAt: '8 min ago',
  },
  {
    id: 'finding-002',
    cveId: 'CVE-2024-6387',
    assetName: 'edge-gateway-02',
    environment: 'Production',
    severity: 'CRITICAL',
    cvssScore: 9.8,
    status: 'IN_PROGRESS',
    assignee: 'Mina Patel',
    updatedAt: '22 min ago',
  },
  {
    id: 'finding-003',
    cveId: 'CVE-2023-44487',
    assetName: 'api-gateway-prod',
    environment: 'Production',
    severity: 'CRITICAL',
    cvssScore: 9.8,
    status: 'OPEN',
    assignee: 'Leo Wong',
    updatedAt: '41 min ago',
  },
  {
    id: 'finding-004',
    cveId: 'CVE-2024-21762',
    assetName: 'vpn-firewall-01',
    environment: 'Staging',
    severity: 'HIGH',
    cvssScore: 9.6,
    status: 'IN_PROGRESS',
    assignee: 'Ava Chen',
    updatedAt: '1 hr ago',
  },
]
export const activityItems: ActivityItem[] = [
  {
    id: 'activity-001',
    initials: 'MP',
    text: 'Mina moved CVE-2024-6387 to In progress',
    time: '22 min ago',
  },
  {
    id: 'activity-002',
    initials: 'CI',
    text: 'CISA sync added 6 known exploited vulnerabilities',
    time: '36 min ago',
  },
  {
    id: 'activity-003',
    initials: 'LW',
    text: 'Leo assigned CVE-2023-44487 to himself',
    time: '41 min ago',
  },
]

export const triageSummary: TriageSummary = {
  open: 12,
  inProgress: 8,
  resolvedThisWeek: 34,
  criticalUnassigned: 4,
  activeAnalystInitials: ['MP', 'LW', 'AC'],
  totalActiveAnalysts: 6,
}

export const environmentRisks: EnvironmentRisk[] = [
  {
    environment: 'Production',
    assetCount: 96,
    exposurePercentage: 78,
    risk: 'High',
  },
  {
    environment: 'Staging',
    assetCount: 51,
    exposurePercentage: 46,
    risk: 'Medium',
  },
  {
    environment: 'Development',
    assetCount: 37,
    exposurePercentage: 24,
    risk: 'Low',
  },
]
