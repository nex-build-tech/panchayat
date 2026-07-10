'use client';
import { Search, UserCheck, UserX } from 'lucide-react';
import { useParams } from 'next/navigation';
import { MOCK_CITIZENS, MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS, formatDate } from '@/lib/utils';

export default function CitizensPage() {
  const params = useParams<{ gpId: string }>();
  const gpId   = params?.gpId ?? 'gp001';
  const gp     = MOCK_PANCHAYATS.find(p => p.id === gpId) ?? MOCK_PANCHAYATS[0];
  const theme  = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];
  const citizens = MOCK_CITIZENS.filter(c => c.gpId === gpId);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Citizens</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>
            {citizens.length} registered · {citizens.filter(c => c.status === 'pending').length} pending approval
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Citizens',   value: gp.totalCitizens, color: theme.primary },
          { label: 'Active',           value: citizens.filter(c => c.status === 'active').length,  color: '#10b981' },
          { label: 'Pending Approval', value: citizens.filter(c => c.status === 'pending').length, color: '#f59e0b' },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-4" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            <div className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
        <div className="flex items-center gap-3 px-5 py-3 border-b" style={{ borderColor: '#1e2a3a' }}>
          <Search size={15} style={{ color: '#475569' }} />
          <input placeholder="Search citizens by name, mobile, ward..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-[#475569]" />
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Citizen</th>
              <th>Mobile</th>
              <th>Ward</th>
              <th>Registered</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {citizens.map(c => (
              <tr key={c.id}>
                <td>
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: theme.primary }}>
                      {c.name.slice(0, 1)}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{c.name}</div>
                      <div className="text-xs" style={{ color: '#475569' }}>{c.village}</div>
                    </div>
                  </div>
                </td>
                <td className="text-sm" style={{ color: '#94a3b8' }}>{c.mobile}</td>
                <td className="text-sm" style={{ color: '#94a3b8' }}>{c.ward}</td>
                <td className="text-xs" style={{ color: '#64748b' }}>{formatDate(c.registeredAt)}</td>
                <td><span className={`status-badge ${STATUS_COLORS[c.status]}`}>{STATUS_LABELS[c.status]}</span></td>
                <td>
                  {c.status === 'pending' ? (
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-medium"
                        style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
                        <UserCheck size={12} /> Approve
                      </button>
                      <button className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-medium"
                        style={{ background: 'rgba(239,68,68,0.08)', color: '#f87171' }}>
                        <UserX size={12} /> Reject
                      </button>
                    </div>
                  ) : (
                    <button className="text-xs px-3 py-1.5 rounded-lg font-medium"
                      style={{ background: `${theme.primary}18`, color: theme.primary }}>
                      View Profile
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
