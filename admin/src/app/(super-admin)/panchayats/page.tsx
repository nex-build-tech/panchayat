import { Plus, Search } from 'lucide-react';
import Link from 'next/link';
import { MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS } from '@/lib/utils';

export default function PanchayatsPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Gram Panchayats</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>{MOCK_PANCHAYATS.length} panchayats registered on the platform</p>
        </div>
        <Link href="/panchayats/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: '#4f46e5' }}>
          <Plus size={15} /> Onboard New GP
        </Link>
      </div>

      {/* Search / filter bar */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 flex items-center gap-3 px-4 rounded-xl"
          style={{ background: '#111827', border: '1px solid #1e2a3a', height: 42 }}>
          <Search size={15} style={{ color: '#475569' }} />
          <input placeholder="Search by village, district, GP code..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-[#475569]" />
        </div>
        {['All', 'Active', 'Pending', 'Onboarding', 'Suspended'].map(f => (
          <button key={f} className="px-4 py-2 rounded-xl text-sm font-medium transition-colors"
            style={f === 'All'
              ? { background: '#1e1b4b', color: '#a5b4fc', border: '1px solid #312e81' }
              : { background: '#111827', color: '#475569', border: '1px solid #1e2a3a' }}>
            {f}
          </button>
        ))}
      </div>

      {/* GP Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {MOCK_PANCHAYATS.map(gp => {
          const theme = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];
          return (
            <div key={gp.id} className="rounded-2xl overflow-hidden transition-all hover:scale-[1.01]"
              style={{ background: '#111827', border: '1px solid #1e2a3a' }}>

              {/* Color header bar */}
              <div className="h-2" style={{ background: theme.primary }} />

              <div className="p-5">
                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                      style={{ background: theme.primary }}>
                      {gp.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{gp.nameMr} ग्रामपंचायत</div>
                      <div className="text-xs" style={{ color: '#475569' }}>{gp.taluka} · {gp.district}</div>
                    </div>
                  </div>
                  <span className={`status-badge ${STATUS_COLORS[gp.status]}`}>{STATUS_LABELS[gp.status]}</span>
                </div>

                {/* GP Code */}
                <div className="text-xs font-mono mb-4 px-2.5 py-1.5 rounded-lg inline-block"
                  style={{ background: '#0a0d14', color: '#64748b', border: '1px solid #1e2a3a' }}>
                  {gp.gpCode}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: 'Citizens', value: gp.totalCitizens.toLocaleString(), color: '#4f46e5' },
                    { label: 'Complaints', value: gp.pendingComplaints, color: gp.pendingComplaints > 0 ? '#f59e0b' : '#10b981' },
                    { label: 'Documents', value: gp.pendingDocuments,  color: gp.pendingDocuments > 0 ? '#f59e0b' : '#10b981' },
                  ].map(s => (
                    <div key={s.label} className="text-center rounded-xl py-3"
                      style={{ background: '#0a0d14', border: '1px solid #1e2a3a' }}>
                      <div className="text-lg font-bold" style={{ color: s.color }}>{s.value}</div>
                      <div className="text-xs" style={{ color: '#475569' }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Theme badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: `${theme.primary}18`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
                    {theme.emoji} {theme.label}
                  </span>
                </div>

                {/* Admin info */}
                <div className="flex items-center gap-2 py-3 border-t" style={{ borderColor: '#1e2a3a' }}>
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: theme.primary }}>
                    {gp.adminName.slice(0, 1)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-white">{gp.adminName}</div>
                    <div className="text-xs" style={{ color: '#475569' }}>{gp.adminMobile}</div>
                  </div>
                  <Link href={`/${gp.id}/dashboard`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                    style={{ background: `${theme.primary}18`, color: theme.primary }}>
                    Open GP →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        {/* Add new card */}
        <Link href="/panchayats/new"
          className="rounded-2xl flex flex-col items-center justify-center p-8 transition-all hover:scale-[1.01]"
          style={{ background: '#0d1117', border: '2px dashed #1e2a3a', minHeight: 320 }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
            style={{ background: '#1e1b4b', border: '1px solid #312e81' }}>
            <Plus size={22} color="#818cf8" />
          </div>
          <div className="text-sm font-semibold text-white mb-1">Onboard New GP</div>
          <div className="text-xs text-center" style={{ color: '#475569', maxWidth: 160 }}>
            Register a new Gram Panchayat on the platform
          </div>
        </Link>
      </div>
    </div>
  );
}
