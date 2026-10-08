export function DashboardTopbar() {
  return (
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
  )
}
