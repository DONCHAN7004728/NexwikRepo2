import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getAuthorizedAdmin } from '@/lib/admin-auth'
import { listNexwikApplications, type NexwikApplicationSummary } from '@/lib/nexwik-admin-data'
import { AdminDashboard, type AdminView } from './view'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Nexwik Onboarding Admin', robots: { index: false, follow: false } }

const views: AdminView[] = ['dashboard', 'bank-changes', 'enquiries', 'statement-splitter', 'pending-recon', 'bank-consolidator']

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  let admin
  try { admin = await getAuthorizedAdmin(await headers()) } catch { throw new Error('Administrator authentication is temporarily unavailable.') }
  if (!admin) redirect('/admin')
  let applications: NexwikApplicationSummary[]
  let error = false
  try { applications = await listNexwikApplications() } catch { applications = []; error = true }
  const requestedView = (await searchParams).view
  const view = views.find((item) => item === requestedView) ?? 'dashboard'
  return <AdminDashboard applications={applications} error={error} email={admin.name} view={view} />
}
