import type { ActivityItem } from '../../types'

type RecentActivityProps = {
  activities: ActivityItem[]
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <section className="dashboard-panel activity-panel" id="audit-log">
      <div className="panel-header panel-header--compact">
        <div>
          <p className="dashboard-eyebrow">Audit trail</p>
          <h2>Recent activity</h2>
        </div>
        <a href="#full-audit-log">View audit log</a>
      </div>

      <ul className="activity-list">
        {activities.map((activity) => (
          <li key={activity.id}>
            <span className="activity-avatar">{activity.initials}</span>
            <p>
              {activity.text}
              <time>{activity.time}</time>
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
