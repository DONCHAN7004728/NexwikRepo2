import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getAuthorizedAdmin } from '@/lib/admin-auth'
import { listNexwikApplications, type NexwikApplicationSummary } from '@/lib/nexwik-admin-data'
import { AdminDashboard } from './view'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  let admin
  try { admin = await getAuthorizedAdmin(await headers()) } catch { throw new Error('Administrator authentication is temporarily unavailable.') }
  if (!admin) redirect('/admin')
  let applications: NexwikApplicationSummary[]
  let error = false
  try { applications = await listNexwikApplications() } catch { applications = []; error = true }
  return <AdminDashboard applications={applications} error={error} email={admin.email} />
}
