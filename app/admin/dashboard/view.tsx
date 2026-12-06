'use client'

import { useState } from 'react'
import { LayoutGrid, Search, LogOut } from 'lucide-react'
import type { NexwikApplicationSummary } from '@/lib/nexwik-admin-data'
import { SignOutButton } from '../admin-auth-form'
import styles from './dashboard.module.css'

export function AdminDashboard({ applications, error, email }: { applications: NexwikApplicationSummary[]; error: boolean; email: string }) {
  const [search, setSearch] = useState('')
  const results = applications.filter((item) => [item.companyName, item.email, item.id, item.companyType].some((value) => value.toLowerCase().includes(search.toLowerCase().trim())))
  return <div className={`${styles.shell} font-sans`}>
    <aside className={styles.sidebar} aria-label="Admin menu">
      <a className={styles.brand} href="/admin/dashboard"><img src="/img/nexwik-mark-clear.png" alt="" width="38" height="38" /> <strong>Nexwik</strong><span>ADMIN</span></a>
      <p className={styles.caption}>OVERVIEW</p><nav><a href="/admin/dashboard" className={styles.active}><LayoutGrid size={17} /> Dashboard</a></nav>
      <div className={styles.sideFoot}><p>{email}</p><div><LogOut size={16} /><SignOutButton /></div></div>
    </aside>
    <main className={styles.main}>
      <label className={styles.search}><Search size={18} /><span className="sr-only">Search applications</span><input type="search" placeholder="Search merchant, application ID or email..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      <header className={styles.hero}><p>MERCHANT ONBOARDING</p><h1>Merchant applications</h1><span>Review applications from your existing Nexwik database.</span></header>
      <section className={styles.tableCard} aria-labelledby="applications-heading">
        <div className={styles.tableTitle}><h2 id="applications-heading">All applications</h2><span>{error ? 'Unavailable' : `${results.length} shown`}</span></div>
        {error ? <p className={styles.empty} role="alert">Applications are temporarily unavailable. Please try again later.</p> : <div className={styles.tableWrap}><table><thead><tr><th>MERCHANT</th><th>APPLICATION ID</th><th>BUSINESS TYPE</th><th>CURRENT STEP</th></tr></thead><tbody>{results.map((item, index) => <tr key={`${item.id}-${index}`}><td><strong>{item.companyName || 'Unnamed merchant'}</strong><small>{item.email || 'Email unavailable'}</small></td><td>{item.id || '—'}</td><td>{item.companyType || '—'}</td><td>{item.currentStep ?? '—'}</td></tr>)}</tbody></table>{results.length === 0 && <p className={styles.empty}>{search ? 'No applications match your search.' : 'No applications found.'}</p>}</div>}
        {!error && applications.length === 200 && <p className={styles.footnote}>Showing up to 200 applications.</p>}
      </section>
      <p className={styles.footnote}>Application records are read-only. Review actions and the original admin tools are not yet available.</p>
    </main>
  </div>
}
