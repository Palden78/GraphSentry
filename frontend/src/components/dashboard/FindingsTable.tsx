import type { DashboardFinding, FindingStatus } from '../../types'

type FindingsTableProps = {
  findings: DashboardFinding[]
}

const statusLabels: Record<FindingStatus, string> = {
  OPEN: 'Open',
  IN_PROGRESS: 'In progress',
  RESOLVED: 'Resolved',
  FALSE_POSITIVE: 'False positive',
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function FindingsTable({ findings }: FindingsTableProps) {
  return (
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
          {findings.map((finding) => (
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
                <span
                  className={`severity-badge severity-badge--${finding.severity.toLowerCase()}`}
                >
                  {finding.severity}
                </span>
              </td>
              <td>
                <span
                  className={`status-badge status-badge--${finding.status.toLowerCase().replace('_', '-')}`}
                >
                  {statusLabels[finding.status]}
                </span>
              </td>
              <td>
                {finding.assignee ? (
                  <span className="table-assignee">
                    <span>{getInitials(finding.assignee)}</span>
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
  )
}
