import type { EnvironmentRisk } from '../../types'

type EnvironmentRiskPanelProps = {
  environments: EnvironmentRisk[]
}

export function EnvironmentRiskPanel({
  environments,
}: EnvironmentRiskPanelProps) {
  return (
    <section className="dashboard-panel environment-panel" id="assets">
      <div className="panel-header panel-header--compact">
        <div>
          <p className="dashboard-eyebrow">Asset exposure</p>
          <h2>Risk by environment</h2>
        </div>
        <a href="#asset-inventory">Asset inventory</a>
      </div>

      <div className="environment-list">
        {environments.map((environment) => (
          <div key={environment.environment}>
            <span>
              <strong>{environment.environment}</strong>
              <small>{environment.assetCount} assets</small>
            </span>
            <span className="environment-bar">
              <i style={{ width: `${environment.exposurePercentage}%` }} />
            </span>
            <strong
              className={`environment-score environment-score--${environment.risk.toLowerCase()}`}
            >
              {environment.risk}
            </strong>
          </div>
        ))}
      </div>
    </section>
  )
}
