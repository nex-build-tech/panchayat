import { Search, Download } from 'lucide-react';
import { MOCK_CITIZENS, MOCK_PANCHAYATS } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS, formatDate } from '@/lib/utils';

export default function UsersPage() {
  const allCitizens = MOCK_CITIZENS;
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">All Users</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>{allCitizens.length} citizens across all panchayats</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{ background: '#111827', color: '#e2e8f0', border: '1px solid #1e2a3a' }}>
          <Download size={15} /> Export CSV
        </button>
      </div>
      <div className="rounded-2xl overflow-hidden" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
        <div className="flex items-center gap-3 px-5 py-3 border-b" style={{ borderColor: '#1e2a3a' }}>
          <Search size={15} style={{ color: '#475569' }} />
          <input placeholder="Search users..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-[#475569]" />
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Citizen</th>
              <th>Mobile</th>
              <th>Panchayat</th>
              <th>Ward</th>
              <th>Registered</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {allCitizens.map(c => {
              const gp = MOCK_PANCHAYATS.find(p => p.id === c.gpId);
              return (
                <tr key={c.id}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: '#1e1b4b' }}>{c.name.slice(0, 1)}</div>
                      <div>
                        <div className="text-sm font-medium text-white">{c.name}</div>
                        <div className="text-xs" style={{ color: '#475569' }}>{c.village}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm" style={{ color: '#94a3b8' }}>{c.mobile}</td>
                  <td className="text-sm" style={{ color: '#94a3b8' }}>{gp?.nameMr ?? '—'}</td>
                  <td className="text-sm" style={{ color: '#94a3b8' }}>{c.ward}</td>
                  <td className="text-xs" style={{ color: '#64748b' }}>{formatDate(c.registeredAt)}</td>
                  <td><span className={`status-badge ${STATUS_COLORS[c.status]}`}>{STATUS_LABELS[c.status]}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
