import {
  Building2, Users, FileText, AlertCircle,
  TrendingUp, CheckCircle2, Clock, Plus,
} from 'lucide-react';
import Link from 'next/link';
import { MOCK_PANCHAYATS, PLATFORM_STATS } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS, formatDate } from '@/lib/utils';

function StatCard({ label, value, sub, icon: Icon, color }: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; color: string;
}) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
          <Icon size={18} color={color} />
        </div>
        <span className="text-xs font-semibold px-2 py-1 rounded-full"
          style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}>
          +{PLATFORM_STATS.growthPercent}%
        </span>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className="text-sm" style={{ color: '#64748b' }}>{label}</div>
      {sub && <div className="text-xs mt-1" style={{ color: '#334155' }}>{sub}</div>}
    </div>
  );
}

export default function SuperDashboard() {
  const stats = [
    { label: 'Total Panchayats', value: PLATFORM_STATS.totalGPs,        sub: `${PLATFORM_STATS.activeGPs} active`,         icon: Building2,   color: '#4f46e5' },
    { label: 'Total Citizens',   value: PLATFORM_STATS.totalCitizens,   sub: 'across all GPs',                             icon: Users,       color: '#10b981' },
    { label: 'Pending Complaints', value: PLATFORM_STATS.pendingComplaints, sub: 'need attention',                         icon: AlertCircle, color: '#f59e0b' },
    { label: 'Documents Issued', value: PLATFORM_STATS.documentsIssued, sub: `₹${PLATFORM_STATS.revenueThisMonth.toLocaleString()} collected`, icon: FileText, color: '#06b6d4' },
  ];

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Platform Dashboard</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>Overview of all Gram Panchayats — {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        <Link href="/panchayats/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
          style={{ background: '#4f46e5' }}>
          <Plus size={16} /> Onboard New GP
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map(s => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Panchayat list */}
        <div className="xl:col-span-2 rounded-2xl" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: '#1e2a3a' }}>
            <h2 className="text-sm font-semibold text-white">Gram Panchayats</h2>
            <Link href="/panchayats" className="text-xs font-medium" style={{ color: '#4f46e5' }}>
              View all →
            </Link>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Village</th>
                <th>District</th>
                <th>Citizens</th>
                <th>Status</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PANCHAYATS.map(gp => (
                <tr key={gp.id}>
                  <td>
                    <Link href={`/${gp.id}/dashboard`} className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg text-xs font-bold text-white flex items-center justify-center"
                        style={{ background: gp.status === 'active' ? '#0f4c35' : '#1e2a3a' }}>
                        {gp.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{gp.nameMr}</div>
                        <div className="text-xs" style={{ color: '#475569' }}>{gp.gpCode}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="text-sm" style={{ color: '#94a3b8' }}>{gp.district}</td>
                  <td className="text-sm font-semibold text-white">{gp.totalCitizens.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${STATUS_COLORS[gp.status]}`}>
                      {STATUS_LABELS[gp.status]}
                    </span>
                  </td>
                  <td>
                    {gp.pendingComplaints + gp.pendingDocuments > 0 ? (
                      <span className="text-sm font-semibold" style={{ color: '#f59e0b' }}>
                        {gp.pendingComplaints + gp.pendingDocuments} tasks
                      </span>
                    ) : (
                      <CheckCircle2 size={15} color="#10b981" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick actions + activity */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl p-5" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Onboard New GP',       href: '/panchayats/new', color: '#4f46e5', icon: Plus },
                { label: 'Manage Themes',        href: '/themes',         color: '#ec4899', icon: TrendingUp },
                { label: 'View All Complaints',  href: '/users',          color: '#f59e0b', icon: AlertCircle },
              ].map(a => (
                <Link key={a.label} href={a.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors"
                  style={{ background: `${a.color}0d`, color: a.color, border: `1px solid ${a.color}20` }}>
                  <a.icon size={15} />
                  {a.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-5 flex-1" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            <h3 className="text-sm font-semibold text-white mb-4">Recent Activity</h3>
            <div className="flex flex-col gap-3">
              {[
                { text: 'Yewalewadi GP went live', time: '2h ago', dot: '#10b981' },
                { text: 'Kole GP: 4 new citizens', time: '5h ago', dot: '#4f46e5' },
                { text: '12 documents issued today', time: '8h ago', dot: '#06b6d4' },
                { text: 'Nerle: complaint resolved', time: 'Yesterday', dot: '#f59e0b' },
                { text: 'Amboli GP onboarding started', time: '2d ago', dot: '#a855f7' },
              ].map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.dot }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-white">{a.text}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#475569' }}><Clock size={10} className="inline mr-1" />{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
