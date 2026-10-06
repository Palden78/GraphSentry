import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { LoginCredentials } from './types'
import './App.css'

async function simulateLogin(credentials: LoginCredentials): Promise<void> {
  await new Promise((resolve) => window.setTimeout(resolve, 900))

  if (!credentials.email || !credentials.password) {
    throw new Error('Email and password are required.')
  }

  throw new Error('Invalid email or password. Please try again.')
}

function ShieldMark() {
  return (
    <svg
      aria-hidden="true"
      className="shield-mark"
      viewBox="0 0 48 48"
      fill="none"
    >
      <path
        d="M24 4 40 10v11c0 10.3-6.4 18.8-16 23-9.6-4.2-16-12.7-16-23V10l16-6Z"
        fill="currentColor"
      />
      <path
        d="m17 24 4.2 4.2L31.5 18"
        stroke="#06120e"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function App() {
  const [userEmail, setUserEmail] = useState('')
  const [userPass, setUserPass] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChangeEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setUserEmail(event.target.value)
  }

  const handleChangePass = (event: ChangeEvent<HTMLInputElement>) => {
    setUserPass(event.target.value)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (isSubmitting) return

    const credentials: LoginCredentials = {
      email: userEmail.trim(),
      password: userPass,
    }

    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      await simulateLogin(credentials)
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to sign in. Please try again.'

      setErrorMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="brand-panel" aria-labelledby="brand-heading">
        <div className="brand-panel__glow" aria-hidden="true" />

        <a className="brand" href="/" aria-label="GraphSentry home">
          <span className="brand__icon">
            <ShieldMark />
          </span>
          <span>GraphSentry</span>
        </a>

        <div className="brand-panel__content">
          <p className="eyebrow">Security operations workspace</p>
          <h1 id="brand-heading">
            See the risk.
            <br />
            Secure what matters.
          </h1>
          <p className="brand-panel__description">
            Triage vulnerabilities, protect critical assets, and keep your
            organization&apos;s security posture in focus.
          </p>

          <ul className="feature-list" aria-label="Platform capabilities">
            <li>
              <span className="feature-list__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M4 18V9m6 9V5m6 13v-6m4 6H2" />
                </svg>
              </span>
              <span>
                <strong>Prioritize real risk</strong>
                Focus remediation on the findings that matter most.
              </span>
            </li>
            <li>
              <span className="feature-list__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 3 4 7v5c0 5 3.2 8.1 8 10 4.8-1.9 8-5 8-10V7l-8-4Z" />
                  <path d="m8.5 12 2.2 2.2 4.8-5" />
                </svg>
              </span>
              <span>
                <strong>Coordinate remediation</strong>
                Keep analysts, owners, and audit history aligned.
              </span>
            </li>
          </ul>
        </div>

        <p className="brand-panel__footer">
          Threat intelligence powered by CISA KEV and NVD
        </p>
      </section>

      <section className="login-panel" aria-labelledby="login-heading">
        <div className="mobile-brand">
          <span className="brand__icon">
            <ShieldMark />
          </span>
          <span>GraphSentry</span>
        </div>

        <div className="login-card">
          <div className="login-card__header">
            <p className="eyebrow">Authorized personnel only</p>
            <h2 id="login-heading">Welcome back</h2>
            <p>Sign in to access your security operations dashboard.</p>
          </div>

          <form
            className="login-form"
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
          >
            <div className="form-field">
              <label htmlFor="email">Work email</label>
              <div className="input-wrap">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16v12H4V6Z" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  placeholder="analyst@company.com"
                  required
                  value={userEmail}
                  onChange={handleChangeEmail}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="form-field">
              <div className="form-field__label-row">
                <label htmlFor="password">Password</label>
                <a href="#forgot-password">Forgot password?</a>
              </div>
              <div className="input-wrap">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="5" y="10" width="14" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  value={userPass}
                  onChange={handleChangePass}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <label className="checkbox-field">
              <input
                type="checkbox"
                name="rememberDevice"
                disabled={isSubmitting}
              />
              <span>Keep me signed in on this device</span>
            </label>

            {errorMessage && (
              <p role="alert" className="form-error">
                {errorMessage}
              </p>
            )}

            <button
              disabled={isSubmitting}
              className="submit-button"
              type="submit"
            >
              {isSubmitting ? 'Signing in…' : 'Sign in to GraphSentry'}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </button>
          </form>

          <div className="security-note">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M12 3 4 7v5c0 5 3.2 8.1 8 10 4.8-1.9 8-5 8-10V7l-8-4Z" />
            </svg>
            <p>
              <strong>Secure access</strong>
              Your session activity is encrypted and recorded for audit.
            </p>
          </div>
        </div>

        <footer className="login-panel__footer">
          <span>© 2026 GraphSentry</span>
          <a href="#privacy">Privacy</a>
          <a href="#support">Contact support</a>
        </footer>
      </section>
    </main>
  )
}

export default App
