import type { AuthenticatedUser, UserRole } from '../../types'
import { ShieldMark } from '../ShieldMark'
import { NavigationIcon } from './NavigationIcon'

type DashboardSidebarProps = {
  user: AuthenticatedUser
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

const roleLabels: Record<UserRole, string> = {
  ADMIN: 'SOC Lead',
  ANALYST: 'Security analyst',
  AUDITOR: 'Read-only auditor',
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  return (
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

        {user.role === 'ADMIN' && (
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
        <span className="user-avatar">{user.initials}</span>
        <span className="sidebar-user__identity">
          <strong>{user.name}</strong>
          <small>{roleLabels[user.role]}</small>
        </span>
        <span className="role-badge">{user.role}</span>
      </div>
    </aside>
  )
}
