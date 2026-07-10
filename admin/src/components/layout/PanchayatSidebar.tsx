'use client';
import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import {
  LayoutDashboard, Users, AlertCircle, FileText, Bell, Settings,
  ChevronRight, LogOut, ArrowLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';

export function PanchayatSidebar() {
  const path   = usePathname();
  const params = useParams<{ gpId: string }>();
  const gpId   = params?.gpId ?? 'gp001';

  const gp    = MOCK_PANCHAYATS.find(p => p.id === gpId) ?? MOCK_PANCHAYATS[0];
  const theme = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];

  const NAV = [
    { href: `/${gpId}/dashboard`,  icon: LayoutDashboard, label: 'Dashboard' },
    { href: `/${gpId}/citizens`,   icon: Users,           label: 'Citizens' },
    { href: `/${gpId}/complaints`, icon: AlertCircle,     label: 'Complaints' },
    { href: `/${gpId}/documents`,  icon: FileText,        label: 'Documents' },
    { href: `/${gpId}/notices`,    icon: Bell,            label: 'Notices' },
    { href: `/${gpId}/settings`,   icon: Settings,        label: 'Settings' },
  ];

  const initials = gp.name.slice(0, 2).toUpperCase();

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col h-screen sticky top-0"
      style={{ background: '#0d1117', borderRight: '1px solid #1e2a3a' }}>

      {/* GP identity */}
      <div className="px-4 py-5 border-b" style={{ borderColor: '#1e2a3a' }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
            style={{ background: theme.primary }}>
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-white truncate">{gp.nameMr} GP</div>
            <div className="text-xs truncate" style={{ color: '#475569' }}>{gp.taluka} · {gp.district}</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs"
          style={{ background: `${theme.primary}18`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
          <span>{theme.emoji}</span>
          <span>{theme.label}</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        <p className="text-xs font-semibold px-3 mb-2" style={{ color: '#334155' }}>VILLAGE ADMIN</p>
        {NAV.map(n => {
          const active = path === n.href || path.startsWith(n.href + '/');
          return (
            <Link key={n.href} href={n.href}
              className="sidebar-link"
              style={active
                ? { background: `${theme.primary}18`, color: theme.primary }
                : {}}>
              <n.icon size={16} />
              {n.label}
              {active && <ChevronRight size={13} className="ml-auto opacity-60" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t" style={{ borderColor: '#1e2a3a' }}>
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{ background: theme.primary }}>
            {gp.adminName.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-white truncate">{gp.adminName}</div>
            <div className="text-xs truncate" style={{ color: '#475569' }}>GP Secretary</div>
          </div>
        </div>
        <Link href="/panchayats" className="sidebar-link mb-1" style={{ color: '#64748b' }}>
          <ArrowLeft size={14} />Switch Panel
        </Link>
        <Link href="/login" className="sidebar-link" style={{ color: '#ef4444' }}>
          <LogOut size={15} />Logout
        </Link>
      </div>
    </aside>
  );
}
