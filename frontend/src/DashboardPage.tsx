import { DashboardSidebar } from './components/dashboard/DashboardSidebar'
import { DashboardTopbar } from './components/dashboard/DashboardTopbar'
import { EnvironmentRiskPanel } from './components/dashboard/EnvironmentRiskPanel'
import { FindingsTable } from './components/dashboard/FindingsTable'
import { MetricCard } from './components/dashboard/MetricCard'
import { RecentActivity } from './components/dashboard/RecentActivity'
import { TriagePanel } from './components/dashboard/TriagePanel'
import {
  activityItems,
  currentUser,
  dashboardMetrics,
  environmentRisks,
  priorityFindings,
  triageSummary,
} from './data/dashboardMockData'
import './Dashboard.css'

export function DashboardPage() {
  return (
    <div className="dashboard-shell" id="overview">
      <DashboardSidebar user={currentUser} />

      <div className="dashboard-workspace">
        <DashboardTopbar />

        <main className="dashboard-content">
          <div className="dashboard-intro">
            <div>
              <p className="dashboard-eyebrow">Organization posture</p>
              <h2>Good morning, {currentUser.name.split(' ')[0]}.</h2>
              <p>Here is what needs attention across your environment today.</p>
            </div>
            <div
              className="posture-score"
              aria-label="Security posture score 82 out of 100"
            >
              <span className="posture-score__ring">82</span>
              <span>
                <strong>Posture score</strong>
                <small>Up 6 points this month</small>
              </span>
            </div>
          </div>

          <section className="metric-grid" aria-label="Security summary">
            {dashboardMetrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </section>

          <div className="dashboard-primary-grid">
            <section className="dashboard-panel findings-panel" id="findings">
              <div className="panel-header">
                <div>
                  <p className="dashboard-eyebrow">Requires attention</p>
                  <h2>Priority findings</h2>
                  <span>
                    Critical and high-severity vulnerabilities across active
                    assets.
                  </span>
                </div>
                <a href="#all-findings">View all findings</a>
              </div>

              <FindingsTable findings={priorityFindings} />
            </section>

            <TriagePanel summary={triageSummary} />
          </div>

          <div className="dashboard-secondary-grid">
            <EnvironmentRiskPanel environments={environmentRisks} />
            <RecentActivity activities={activityItems} />
          </div>
        </main>
      </div>
    </div>
  )
}
