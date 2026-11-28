import { redirect } from 'next/navigation';
import { isAuthenticated } from '@/lib/auth';
import { getDatabase } from '@/lib/db';
import AdminDashboard from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const authed = await isAuthenticated();

  if (!authed) {
    redirect('/admin/login');
  }

  const db = await getDatabase();

  return <AdminDashboard initialProfile={db.profile} initialLinks={db.links || []} />;
}
