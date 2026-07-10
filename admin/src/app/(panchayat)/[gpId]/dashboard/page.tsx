import { Users, AlertCircle, FileText, Bell, TrendingUp, Clock, CheckCircle2, Plus } from 'lucide-react';
import Link from 'next/link';
import { MOCK_PANCHAYATS, MOCK_COMPLAINTS, MOCK_DOCUMENTS, MOCK_NOTICES, GP_THEMES } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS, formatDate } from '@/lib/utils';

export default function GPDashboard({ params }: { params: { gpId: string } }) {
  const gp    = MOCK_PANCHAYATS.find(p => p.id === params.gpId) ?? MOCK_PANCHAYATS[0];
  const theme = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];

  const complaints = MOCK_COMPLAINTS.filter(c => c.gpId === gp.id);
  const documents  = MOCK_DOCUMENTS.filter(d => d.gpId === gp.id);
  const notices    = MOCK_NOTICES.filter(n => n.gpId === gp.id);

  const pendingComplaints = complaints.filter(c => c.status === 'pending').length;
  const pendingDocs       = documents.filter(d => d.status === 'pending').length;

  const stats = [
    { label: 'Total Citizens',    value: gp.totalCitizens, icon: Users,       color: theme.primary },
    { label: 'Open Complaints',   value: pendingComplaints, icon: AlertCircle, color: pendingComplaints > 0 ? '#f59e0b' : '#10b981' },
    { label: 'Pending Documents', value: pendingDocs,       icon: FileText,    color: pendingDocs > 0 ? '#f59e0b' : '#10b981' },
    { label: 'Active Notices',    value: notices.filter(n => n.isPublished).length, icon: Bell, color: theme.accent },
  ];

  return (
    <div className="p-8">
      {/* Header with village branding */}
      <div className="rounded-2xl overflow-hidden mb-8 relative"
        style={{ background: `linear-gradient(135deg, ${theme.primary}ee 0%, ${theme.primary}aa 100%)` }}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)' }} />
        <div className="relative z-10 p-6 flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold opacity-70 mb-1 text-white">{gp.district} · {gp.taluka}</div>
            <h1 className="text-2xl font-bold text-white mb-1">{gp.nameMr} ग्रामपंचायत</h1>
            <p className="text-sm opacity-80 text-white">{theme.emoji} {theme.label} Theme · {gp.gpCode}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">{gp.totalCitizens.toLocaleString()}</div>
            <div className="text-sm opacity-70 text-white">Registered Citizens</div>
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                <s.icon size={17} color={s.color} />
              </div>
            </div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-sm mt-0.5" style={{ color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Complaints */}
        <div className="rounded-2xl" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#1e2a3a' }}>
            <h2 className="text-sm font-semibold text-white">Recent Complaints</h2>
            <Link href={`/${gp.id}/complaints`} className="text-xs font-medium" style={{ color: theme.primary }}>
              View all →
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: '#0f1923' }}>
            {complaints.slice(0, 3).map(c => (
              <div key={c.id} className="px-5 py-3 flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{c.category}</div>
                  <div className="text-xs truncate mt-0.5" style={{ color: '#475569' }}>{c.citizenName} · {c.number}</div>
                </div>
                <span className={`status-badge ml-3 ${STATUS_COLORS[c.status]}`}>{STATUS_LABELS[c.status]}</span>
              </div>
            ))}
            {complaints.length === 0 && (
              <div className="px-5 py-6 text-center text-sm" style={{ color: '#475569' }}>No complaints</div>
            )}
          </div>
        </div>

        {/* Document Requests */}
        <div className="rounded-2xl" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#1e2a3a' }}>
            <h2 className="text-sm font-semibold text-white">Document Requests</h2>
            <Link href={`/${gp.id}/documents`} className="text-xs font-medium" style={{ color: theme.primary }}>
              View all →
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: '#0f1923' }}>
            {documents.slice(0, 4).map(d => (
              <div key={d.id} className="px-5 py-3 flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{d.service}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#475569' }}>{d.citizenName} · {d.number}</div>
                </div>
                <span className={`status-badge ml-3 ${STATUS_COLORS[d.status]}`}>{STATUS_LABELS[d.status]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl p-5" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Create Notice',    href: `/${gp.id}/notices`,    color: theme.primary },
              { label: 'Approve Document', href: `/${gp.id}/documents`,  color: '#10b981' },
              { label: 'Update Complaint', href: `/${gp.id}/complaints`, color: '#f59e0b' },
              { label: 'Add Citizen',      href: `/${gp.id}/citizens`,   color: '#06b6d4' },
            ].map(a => (
              <Link key={a.label} href={a.href}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold transition-all"
                style={{ background: `${a.color}0d`, color: a.color, border: `1px solid ${a.color}20` }}>
                <Plus size={13} />{a.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Notices */}
        <div className="rounded-2xl" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#1e2a3a' }}>
            <h2 className="text-sm font-semibold text-white">Published Notices</h2>
            <Link href={`/${gp.id}/notices`} className="text-xs font-medium" style={{ color: theme.primary }}>
              Manage →
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: '#0f1923' }}>
            {notices.filter(n => n.isPublished).map(n => (
              <div key={n.id} className="px-5 py-3">
                <div className="text-sm font-medium text-white">{n.title}</div>
                <div className="text-xs mt-0.5" style={{ color: '#475569' }}>{n.category} · {formatDate(n.publishedAt)}</div>
              </div>
            ))}
            {notices.filter(n => !n.isPublished).map(n => (
              <div key={n.id} className="px-5 py-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium" style={{ color: '#94a3b8' }}>{n.title}</div>
                  <div className="text-xs mt-0.5" style={{ color: '#475569' }}>
                    <Clock size={10} className="inline mr-1" />Scheduled · {formatDate(n.scheduledFor ?? '')}
                  </div>
                </div>
                <span className="status-badge bg-amber-500/10 text-amber-400 border-amber-500/20">Scheduled</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
