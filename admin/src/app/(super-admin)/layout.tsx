import { SuperAdminSidebar } from '@/components/layout/SuperAdminSidebar';

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <SuperAdminSidebar />
      <main className="flex-1 overflow-auto" style={{ background: '#0a0d14' }}>
        {children}
      </main>
    </div>
  );
}
