import { NavigationIcon } from './NavigationIcon'
import type { TriageSummary } from '../../types'

type TriagePanelProps = {
  summary: TriageSummary
}

export function TriagePanel({ summary }: TriagePanelProps) {
  return (
    <aside className="dashboard-panel triage-panel" id="triage">
      <div className="panel-header panel-header--compact">
        <div>
          <p className="dashboard-eyebrow">Team workload</p>
          <h2>Triage queue</h2>
        </div>
        <span className="queue-count">{summary.open}</span>
      </div>

      <div className="triage-highlight">
        <span className="triage-highlight__icon">
          <NavigationIcon path="M12 3 3.5 19h17L12 3Zm0 5v5m0 3h.01" />
        </span>
        <div>
          <strong>{summary.criticalUnassigned} critical findings</strong>
          <p>Unassigned and waiting for an analyst.</p>
        </div>
      </div>

      <div className="queue-breakdown">
        <div>
          <span>Open</span>
          <strong>{summary.open}</strong>
        </div>
        <div>
          <span>In progress</span>
          <strong>{summary.inProgress}</strong>
        </div>
        <div>
          <span>Resolved this week</span>
          <strong>{summary.resolvedThisWeek}</strong>
        </div>
      </div>

      <div className="queue-progress" aria-label="Triage queue distribution">
        <span className="queue-progress__open" />
        <span className="queue-progress__progress" />
        <span className="queue-progress__resolved" />
      </div>

      <div className="analyst-stack">
        {summary.activeAnalystInitials.map((initials) => (
          <span key={initials}>{initials}</span>
        ))}
        <span>
          +{summary.totalActiveAnalysts - summary.activeAnalystInitials.length}
        </span>
        <p>{summary.totalActiveAnalysts} analysts active today</p>
      </div>

      <button className="secondary-button" type="button">
        Open triage queue
        <span aria-hidden="true">→</span>
      </button>
    </aside>
  )
}
