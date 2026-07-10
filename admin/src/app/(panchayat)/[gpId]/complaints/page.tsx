'use client';
import { useState } from 'react';
import { Search, Filter, ChevronDown, X, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { MOCK_COMPLAINTS, MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS, formatDate } from '@/lib/utils';
import type { Complaint, ComplaintStatus } from '@/lib/types';
import { useParams } from 'next/navigation';

const DEPARTMENTS = ['Water Dept.', 'Road Dept.', 'Sanitation Dept.', 'Electricity Dept.', 'General'];

export default function ComplaintsPage() {
  const params   = useParams<{ gpId: string }>();
  const gpId     = params?.gpId ?? 'gp001';
  const gp       = MOCK_PANCHAYATS.find(p => p.id === gpId) ?? MOCK_PANCHAYATS[0];
  const theme    = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];

  const allComplaints = MOCK_COMPLAINTS.filter(c => c.gpId === gpId);
  const [filter, setFilter]   = useState<ComplaintStatus | 'all'>('all');
  const [selected, setSelected] = useState<Complaint | null>(null);
  const [assignTo, setAssignTo] = useState('');
  const [newStatus, setNewStatus] = useState<ComplaintStatus>('in_progress');

  const filtered = filter === 'all' ? allComplaints : allComplaints.filter(c => c.status === filter);
  const counts = {
    all:         allComplaints.length,
    pending:     allComplaints.filter(c => c.status === 'pending').length,
    in_progress: allComplaints.filter(c => c.status === 'in_progress').length,
    resolved:    allComplaints.filter(c => c.status === 'resolved').length,
  };

  return (
    <div className="p-8 flex gap-6">
      {/* Main table */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Complaints</h1>
            <p className="text-sm" style={{ color: '#64748b' }}>{allComplaints.length} total complaints for {gp.nameMr}</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-5">
          {(['all','pending','in_progress','resolved'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex items-center gap-2"
              style={filter === f
                ? { background: `${theme.primary}18`, color: theme.primary, border: `1px solid ${theme.primary}30` }
                : { background: '#111827', color: '#475569', border: '1px solid #1e2a3a' }}>
              {f === 'all' ? 'All' : STATUS_LABELS[f]}
              <span className="text-xs px-1.5 py-0.5 rounded-full"
                style={{ background: filter === f ? `${theme.primary}25` : '#1e2a3a', color: filter === f ? theme.primary : '#475569' }}>
                {counts[f as keyof typeof counts]}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 mb-5 px-4 rounded-xl h-11"
          style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <Search size={15} style={{ color: '#475569' }} />
          <input placeholder="Search by number, citizen, category..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-[#475569]" />
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Number</th>
                <th>Citizen</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="cursor-pointer" onClick={() => setSelected(c)}>
                  <td className="font-mono text-xs" style={{ color: '#94a3b8' }}>{c.number}</td>
                  <td>
                    <div className="text-sm font-medium text-white">{c.citizenName}</div>
                    <div className="text-xs" style={{ color: '#475569' }}>{c.citizenMobile}</div>
                  </td>
                  <td className="text-sm">{c.category}</td>
                  <td className="text-xs" style={{ color: '#64748b' }}>{formatDate(c.createdAt)}</td>
                  <td><span className={`status-badge ${STATUS_COLORS[c.status]}`}>{STATUS_LABELS[c.status]}</span></td>
                  <td>
                    <button className="text-xs px-3 py-1.5 rounded-lg font-medium"
                      style={{ background: `${theme.primary}18`, color: theme.primary }}>
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="w-80 flex-shrink-0">
          <div className="rounded-2xl sticky top-8" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#1e2a3a' }}>
              <h3 className="text-sm font-semibold text-white">Complaint Detail</h3>
              <button onClick={() => setSelected(null)}><X size={16} style={{ color: '#475569' }} /></button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <div>
                <div className="text-xs font-mono mb-1" style={{ color: '#475569' }}>{selected.number}</div>
                <span className={`status-badge ${STATUS_COLORS[selected.status]}`}>{STATUS_LABELS[selected.status]}</span>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#475569' }}>CITIZEN</div>
                <div className="text-sm font-semibold text-white">{selected.citizenName}</div>
                <div className="text-xs" style={{ color: '#64748b' }}>{selected.citizenMobile}</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#475569' }}>CATEGORY</div>
                <div className="text-sm font-medium text-white">{selected.category}</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#475569' }}>DESCRIPTION</div>
                <div className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>{selected.description}</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#475569' }}>FILED ON</div>
                <div className="text-sm" style={{ color: '#94a3b8' }}>{formatDate(selected.createdAt)}</div>
              </div>
              {selected.assignedTo && (
                <div>
                  <div className="text-xs mb-1" style={{ color: '#475569' }}>ASSIGNED TO</div>
                  <div className="text-sm" style={{ color: '#94a3b8' }}>{selected.assignedTo}</div>
                </div>
              )}

              {/* Update form */}
              <div className="border-t pt-4" style={{ borderColor: '#1e2a3a' }}>
                <div className="text-xs font-semibold mb-3" style={{ color: '#64748b' }}>UPDATE STATUS</div>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="label">Assign To</label>
                    <select value={assignTo} onChange={e => setAssignTo(e.target.value)}
                      className="input-field text-sm">
                      <option value="">Select department</option>
                      {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label">New Status</label>
                    <select value={newStatus} onChange={e => setNewStatus(e.target.value as ComplaintStatus)}
                      className="input-field text-sm">
                      {['pending','in_progress','resolved','rejected'].map(s => (
                        <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                      ))}
                    </select>
                  </div>
                  <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white"
                    style={{ background: theme.primary }}>
                    Update Complaint
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
