import { PanchayatSidebar } from '@/components/layout/PanchayatSidebar';

export default function PanchayatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <PanchayatSidebar />
      <main className="flex-1 overflow-auto" style={{ background: '#0a0d14' }}>
        {children}
      </main>
    </div>
  );
}
