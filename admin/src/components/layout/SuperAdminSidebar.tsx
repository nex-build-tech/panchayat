'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Building2, Users, Palette, Settings, Leaf,
  ChevronRight, LogOut, Bell,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/dashboard',   icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/panchayats',  icon: Building2,        label: 'Panchayats' },
  { href: '/users',       icon: Users,            label: 'Users' },
  { href: '/themes',      icon: Palette,          label: 'Theme Studio' },
  { href: '/settings',    icon: Settings,         label: 'Settings' },
];

export function SuperAdminSidebar() {
  const path = usePathname();
  return (
    <aside className="w-60 flex-shrink-0 flex flex-col h-screen sticky top-0"
      style={{ background: '#0d1117', borderRight: '1px solid #1e2a3a' }}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b" style={{ borderColor: '#1e2a3a' }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(79,70,229,0.2)', border: '1px solid rgba(79,70,229,0.4)' }}>
          <Leaf size={18} color="#818cf8" />
        </div>
        <div>
          <div className="text-sm font-bold text-white">GramAdmin</div>
          <div className="text-xs" style={{ color: '#475569' }}>Super Admin</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        <p className="text-xs font-semibold px-3 mb-2" style={{ color: '#334155' }}>PLATFORM</p>
        {NAV.map(n => {
          const active = path === n.href || path.startsWith(n.href + '/');
          return (
            <Link key={n.href} href={n.href}
              className={cn('sidebar-link', active && 'active')}>
              <n.icon size={16} />
              {n.label}
              {active && <ChevronRight size={13} className="ml-auto opacity-60" />}
            </Link>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="px-3 py-4 border-t" style={{ borderColor: '#1e2a3a' }}>
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: '#1e1b4b', color: '#a5b4fc' }}>SK</div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-white truncate">Suresh Kulkarni</div>
            <div className="text-xs truncate" style={{ color: '#475569' }}>Super Admin</div>
          </div>
          <Bell size={15} style={{ color: '#475569' }} />
        </div>
        <Link href="/login" className="sidebar-link" style={{ color: '#ef4444' }}>
          <LogOut size={15} />Logout
        </Link>
      </div>
    </aside>
  );
}
