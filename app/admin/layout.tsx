import AuthGuard from '@/components/auth-guard'
import { AdminLayoutClient } from '@/components/admin/admin-layout-client'

export const metadata = {
  title: 'KULLA Admin Dashboard',
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <AdminLayoutClient>
        {children}
      </AdminLayoutClient>
    </AuthGuard>
  )
}
