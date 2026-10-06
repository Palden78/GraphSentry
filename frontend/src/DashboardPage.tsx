import { ShieldMark } from './components/ShieldMark'
import type {
  AuthenticatedUser,
  DashboardFinding,
  FindingStatus,
} from './types'
import './Dashboard.css'

const currentUser: AuthenticatedUser = {
  id: 'user-001',
  name: 'Ava Chen',
  email: 'ava.chen@graphsentry.dev',
  role: 'ADMIN',
  initials: 'AC',
}

const primaryNavigation = [
  {
    label: 'Overview',
    href: '#overview',
    icon: 'M4 13h6V4H4v9Zm10 7h6v-9h-6v9ZM4 20h6v-3H4v3Zm10-13h6V4h-6v3Z',
  },
  {
    label: 'Assets',
    href: '#assets',
    icon: 'M4 6h16v5H4V6Zm0 7h16v5H4v-5ZM7 8.5h.01M7 15.5h.01',
  },
  {
    label: 'Findings',
    href: '#findings',
    icon: 'M12 3 3.5 19h17L12 3Zm0 5v5m0 3h.01',
  },
  {
    label: 'Triage queue',
    href: '#triage',
    badge: '12',
    icon: 'M5 4h14v4H5V4Zm0 6h14v4H5v-4Zm0 6h9v4H5v-4Z',
  },
  {
    label: 'Audit log',
    href: '#audit-log',
    icon: 'M7 3h10v4H7V3ZM5 5H3v16h18V5h-2M8 12h8m-8 4h5',
  },
] as const

const adminNavigation = [
  {
    label: 'Team & access',
    href: '#team',
    icon: 'M16 20v-1.5c0-2-1.8-3.5-4-3.5H6c-2.2 0-4 1.5-4 3.5V20m7-8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-5v6m3-3h-6',
  },
  {
    label: 'Settings',
    href: '#settings',
    icon: 'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7.4-3.5c0-.5-.1-1-.2-1.5l2-1.6-2-3.4-2.5 1a8 8 0 0 0-2.6-1.5L13.7 2h-4l-.4 3a8 8 0 0 0-2.6 1.5l-2.5-1-2 3.4 2 1.6A8 8 0 0 0 4 12c0 .5.1 1 .2 1.5l-2 1.6 2 3.4 2.5-1a8 8 0 0 0 2.6 1.5l.4 3h4l.4-3a8 8 0 0 0 2.6-1.5l2.5 1 2-3.4-2-1.6c.1-.5.2-1 .2-1.5Z',
  },
] as const

const metrics = [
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
] as const

const priorityFindings: DashboardFinding[] = [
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

const statusLabels: Record<FindingStatus, string> = {
  OPEN: 'Open',
  IN_PROGRESS: 'In progress',
  RESOLVED: 'Resolved',
  FALSE_POSITIVE: 'False positive',
}

const activityItems = [
  {
    initials: 'MP',
    text: 'Mina moved CVE-2024-6387 to In progress',
    time: '22 min ago',
  },
  {
    initials: 'CI',
    text: 'CISA sync added 6 known exploited vulnerabilities',
    time: '36 min ago',
  },
  {
    initials: 'LW',
    text: 'Leo assigned CVE-2023-44487 to himself',
    time: '41 min ago',
  },
] as const

function NavigationIcon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d={path} />
    </svg>
  )
}

export function DashboardPage() {
  return (
    <div className="dashboard-shell" id="overview">
      <aside className="dashboard-sidebar">
        <a className="dashboard-brand" href="#overview">
          <span className="dashboard-brand__mark">
            <ShieldMark />
          </span>
          <span>
            GraphSentry
            <small>Security operations</small>
          </span>
        </a>

        <nav className="dashboard-navigation" aria-label="Primary navigation">
          <p className="dashboard-navigation__label">Workspace</p>
          <ul>
            {primaryNavigation.map((item, index) => (
              <li key={item.label}>
                <a
                  className={index === 0 ? 'is-active' : undefined}
                  href={item.href}
                  aria-current={index === 0 ? 'page' : undefined}
                >
                  <NavigationIcon path={item.icon} />
                  <span>{item.label}</span>
                  {'badge' in item && (
                    <span className="navigation-badge">{item.badge}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          {currentUser.role === 'ADMIN' && (
            <div className="admin-navigation">
              <p className="dashboard-navigation__label">Administration</p>
              <ul>
                {adminNavigation.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>
                      <NavigationIcon path={item.icon} />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>

        <div className="sidebar-status">
          <span className="sidebar-status__dot" aria-hidden="true" />
          <span>
            <strong>Threat feeds healthy</strong>
            CISA KEV synced 4 min ago
          </span>
        </div>

        <div className="sidebar-user">
          <span className="user-avatar">{currentUser.initials}</span>
          <span className="sidebar-user__identity">
            <strong>{currentUser.name}</strong>
            <small>SOC Lead</small>
          </span>
          <span className="role-badge">{currentUser.role}</span>
        </div>
      </aside>

      <div className="dashboard-workspace">
        <header className="dashboard-topbar">
          <div className="dashboard-title">
            <p>GraphSentry Labs / Overview</p>
            <h1>Security overview</h1>
          </div>

          <div className="dashboard-actions">
            <label className="dashboard-search">
              <span className="sr-only">Search assets or CVEs</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="6" />
                <path d="m16 16 4 4" />
              </svg>
              <input type="search" placeholder="Search assets or CVEs" />
              <kbd>⌘ K</kbd>
            </label>
            <button
              className="icon-button notification-button"
              type="button"
              aria-label="View notifications"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7Zm4 11h4" />
              </svg>
              <span aria-hidden="true" />
            </button>
            <button className="sync-button" type="button">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M20 7v5h-5M4 17v-5h5m9.5-3A8 8 0 0 0 5 7m.5 8A8 8 0 0 0 19 17" />
              </svg>
              Sync threat data
            </button>
          </div>
        </header>

        <main className="dashboard-content">
          <div className="dashboard-intro">
            <div>
              <p className="dashboard-eyebrow">Organization posture</p>
              <h2>Good morning, {currentUser.name.split(' ')[0]}.</h2>
              <p>Here is what needs attention across your environment today.</p>
            </div>
            <div className="posture-score" aria-label="Security posture score 82 out of 100">
              <span className="posture-score__ring">82</span>
              <span>
                <strong>Posture score</strong>
                <small>Up 6 points this month</small>
              </span>
            </div>
          </div>

          <section className="metric-grid" aria-label="Security summary">
            {metrics.map((metric) => (
              <article className={`metric-card metric-card--${metric.tone}`} key={metric.label}>
                <div className="metric-card__topline">
                  <span className="metric-card__icon">
                    <NavigationIcon path={metric.icon} />
                  </span>
                  <span className="metric-card__trend">{metric.trend}</span>
                </div>
                <p>{metric.label}</p>
                <strong className="metric-card__value">{metric.value}</strong>
                <small>{metric.detail}</small>
              </article>
            ))}
          </section>

          <div className="dashboard-primary-grid">
            <section className="dashboard-panel findings-panel" id="findings">
              <div className="panel-header">
                <div>
                  <p className="dashboard-eyebrow">Requires attention</p>
                  <h2>Priority findings</h2>
                  <span>Critical and high-severity vulnerabilities across active assets.</span>
                </div>
                <a href="#all-findings">View all findings</a>
              </div>

              <div className="findings-table-wrap">
                <table className="findings-table">
                  <caption className="sr-only">Priority vulnerability findings</caption>
                  <thead>
                    <tr>
                      <th scope="col">Finding</th>
                      <th scope="col">Asset</th>
                      <th scope="col">Severity</th>
                      <th scope="col">Status</th>
                      <th scope="col">Owner</th>
                      <th scope="col">Updated</th>
                    </tr>
                  </thead>
                  <tbody>
                    {priorityFindings.map((finding) => (
                      <tr key={finding.id}>
                        <td>
                          <a className="finding-id" href={`#${finding.id}`}>
                            {finding.cveId}
                          </a>
                          <small>CVSS {finding.cvssScore.toFixed(1)}</small>
                        </td>
                        <td>
                          <strong>{finding.assetName}</strong>
                          <small>{finding.environment}</small>
                        </td>
                        <td>
                          <span className={`severity-badge severity-badge--${finding.severity.toLowerCase()}`}>
                            {finding.severity}
                          </span>
                        </td>
                        <td>
                          <span className={`status-badge status-badge--${finding.status.toLowerCase().replace('_', '-')}`}>
                            {statusLabels[finding.status]}
                          </span>
                        </td>
                        <td>
                          {finding.assignee ? (
                            <span className="table-assignee">
                              <span>{finding.assignee.split(' ').map((name) => name[0]).join('')}</span>
                              {finding.assignee}
                            </span>
                          ) : (
                            <span className="unassigned-label">Unassigned</span>
                          )}
                        </td>
                        <td className="updated-cell">{finding.updatedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <aside className="dashboard-panel triage-panel" id="triage">
              <div className="panel-header panel-header--compact">
                <div>
                  <p className="dashboard-eyebrow">Team workload</p>
                  <h2>Triage queue</h2>
                </div>
                <span className="queue-count">12</span>
              </div>

              <div className="triage-highlight">
                <span className="triage-highlight__icon">
                  <NavigationIcon path="M12 3 3.5 19h17L12 3Zm0 5v5m0 3h.01" />
                </span>
                <div>
                  <strong>4 critical findings</strong>
                  <p>Unassigned and waiting for an analyst.</p>
                </div>
              </div>

              <div className="queue-breakdown">
                <div>
                  <span>Open</span>
                  <strong>12</strong>
                </div>
                <div>
                  <span>In progress</span>
                  <strong>8</strong>
                </div>
                <div>
                  <span>Resolved this week</span>
                  <strong>34</strong>
                </div>
              </div>

              <div className="queue-progress" aria-label="Triage queue distribution">
                <span className="queue-progress__open" />
                <span className="queue-progress__progress" />
                <span className="queue-progress__resolved" />
              </div>

              <div className="analyst-stack">
                <span>MP</span>
                <span>LW</span>
                <span>AC</span>
                <span>+3</span>
                <p>6 analysts active today</p>
              </div>

              <button className="secondary-button" type="button">
                Open triage queue
                <span aria-hidden="true">→</span>
              </button>
            </aside>
          </div>

          <div className="dashboard-secondary-grid">
            <section className="dashboard-panel environment-panel" id="assets">
              <div className="panel-header panel-header--compact">
                <div>
                  <p className="dashboard-eyebrow">Asset exposure</p>
                  <h2>Risk by environment</h2>
                </div>
                <a href="#asset-inventory">Asset inventory</a>
              </div>
              <div className="environment-list">
                <div>
                  <span><strong>Production</strong><small>96 assets</small></span>
                  <span className="environment-bar"><i style={{ width: '78%' }} /></span>
                  <strong className="environment-score environment-score--high">High</strong>
                </div>
                <div>
                  <span><strong>Staging</strong><small>51 assets</small></span>
                  <span className="environment-bar"><i style={{ width: '46%' }} /></span>
                  <strong className="environment-score environment-score--medium">Medium</strong>
                </div>
                <div>
                  <span><strong>Development</strong><small>37 assets</small></span>
                  <span className="environment-bar"><i style={{ width: '24%' }} /></span>
                  <strong className="environment-score environment-score--low">Low</strong>
                </div>
              </div>
            </section>

            <section className="dashboard-panel activity-panel" id="audit-log">
              <div className="panel-header panel-header--compact">
                <div>
                  <p className="dashboard-eyebrow">Audit trail</p>
                  <h2>Recent activity</h2>
                </div>
                <a href="#full-audit-log">View audit log</a>
              </div>
              <ul className="activity-list">
                {activityItems.map((activity) => (
                  <li key={`${activity.initials}-${activity.time}`}>
                    <span className="activity-avatar">{activity.initials}</span>
                    <p>{activity.text}<time>{activity.time}</time></p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
