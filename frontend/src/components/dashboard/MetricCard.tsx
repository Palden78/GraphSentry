import type { DashboardMetric } from '../../types'
import { NavigationIcon } from './NavigationIcon'

type MetricCardProps = {
  metric: DashboardMetric
}

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <article className={`metric-card metric-card--${metric.tone}`}>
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
  )
}
