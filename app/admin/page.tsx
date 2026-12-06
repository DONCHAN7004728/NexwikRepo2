import type { Metadata } from 'next'
import styles from './sign-in.module.css'

export const metadata: Metadata = {
  title: 'Nexwik Onboarding Admin',
  description: 'Nexwik merchant application administration.',
}

export default function AdminPage() {
  return (
    <main className={`${styles.page} font-sans`}>
      <section className={styles.card} aria-labelledby="admin-title">
        <img className={styles.logo} src="/img/nexwik-mark-clear.png" width="58" height="58" alt="Nexwik" />
        <h1 id="admin-title">Nexwik Admin</h1>
        <p className={styles.subtitle}>Sign in to review merchant applications.</p>
        <div className={styles.form}>
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" autoComplete="current-password" disabled aria-describedby="admin-unavailable" />
          <button type="button" disabled>Sign in</button>
          <p id="admin-unavailable" className={styles.notice} role="status">Admin sign-in is not configured for this project yet.</p>
        </div>
      </section>
    </main>
  )
}
