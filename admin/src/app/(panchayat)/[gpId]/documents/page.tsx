'use client';
import { useState } from 'react';
import { Search, Upload, Download, CheckCircle2, X, Eye } from 'lucide-react';
import { useParams } from 'next/navigation';
import { MOCK_DOCUMENTS, MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';
import { STATUS_COLORS, STATUS_LABELS, formatDate, formatCurrency } from '@/lib/utils';
import type { DocumentRequest } from '@/lib/types';

export default function DocumentsPage() {
  const params  = useParams<{ gpId: string }>();
  const gpId    = params?.gpId ?? 'gp001';
  const gp      = MOCK_PANCHAYATS.find(p => p.id === gpId) ?? MOCK_PANCHAYATS[0];
  const theme   = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];
  const docs    = MOCK_DOCUMENTS.filter(d => d.gpId === gpId);
  const [selected, setSelected] = useState<DocumentRequest | null>(null);

  return (
    <div className="p-8 flex gap-6">
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Document Requests</h1>
            <p className="text-sm" style={{ color: '#64748b' }}>{docs.length} applications · {docs.filter(d=>d.status==='pending').length} pending approval</p>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Pending',    value: docs.filter(d => d.status==='pending').length,    color: '#f59e0b' },
            { label: 'Processing', value: docs.filter(d => d.status==='processing').length,  color: '#a855f7' },
            { label: 'Approved',   value: docs.filter(d => d.status==='approved').length,    color: '#10b981' },
            { label: 'Rejected',   value: docs.filter(d => d.status==='rejected').length,    color: '#ef4444' },
          ].map(s => (
            <div key={s.label} className="rounded-xl p-4" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
              <div className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
          <div className="flex items-center gap-3 px-5 py-3 border-b" style={{ borderColor: '#1e2a3a' }}>
            <Search size={15} style={{ color: '#475569' }} />
            <input placeholder="Search by number, citizen, service..." className="bg-transparent text-sm text-white outline-none flex-1 placeholder-[#475569]" />
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Application</th>
                <th>Citizen</th>
                <th>Service</th>
                <th>Fee</th>
                <th>Applied On</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {docs.map(d => (
                <tr key={d.id} className="cursor-pointer" onClick={() => setSelected(d)}>
                  <td className="font-mono text-xs" style={{ color: '#94a3b8' }}>{d.number}</td>
                  <td>
                    <div className="text-sm font-medium text-white">{d.citizenName}</div>
                    <div className="text-xs" style={{ color: '#475569' }}>{d.citizenMobile}</div>
                  </td>
                  <td className="text-sm">{d.service}</td>
                  <td>
                    <span className="text-sm font-semibold text-white">{formatCurrency(d.fee)}</span>
                    {d.paidAt && <div className="text-xs" style={{ color: '#10b981' }}>Paid</div>}
                  </td>
                  <td className="text-xs" style={{ color: '#64748b' }}>{formatDate(d.createdAt)}</td>
                  <td><span className={`status-badge ${STATUS_COLORS[d.status]}`}>{STATUS_LABELS[d.status]}</span></td>
                  <td>
                    <button className="text-xs px-3 py-1.5 rounded-lg font-medium"
                      style={{ background: `${theme.primary}18`, color: theme.primary }}>
                      {d.status === 'pending' ? 'Review' : 'View'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approval panel */}
      {selected && (
        <div className="w-80 flex-shrink-0">
          <div className="rounded-2xl sticky top-8" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: '#1e2a3a' }}>
              <h3 className="text-sm font-semibold text-white">Application Detail</h3>
              <button onClick={() => setSelected(null)}><X size={16} style={{ color: '#475569' }} /></button>
            </div>
            <div className="p-5 flex flex-col gap-4">
              <div>
                <div className="text-xs font-mono mb-1.5" style={{ color: '#475569' }}>{selected.number}</div>
                <span className={`status-badge ${STATUS_COLORS[selected.status]}`}>{STATUS_LABELS[selected.status]}</span>
              </div>

              {[
                { label: 'SERVICE',   value: selected.service },
                { label: 'CITIZEN',  value: `${selected.citizenName} · ${selected.citizenMobile}` },
                { label: 'FEE',      value: formatCurrency(selected.fee) },
                { label: 'APPLIED',  value: formatDate(selected.createdAt) },
                ...(selected.paidAt ? [{ label: 'PAID ON', value: formatDate(selected.paidAt) }] : []),
                ...(selected.approvedAt ? [{ label: 'APPROVED', value: formatDate(selected.approvedAt) }] : []),
              ].map(r => (
                <div key={r.label}>
                  <div className="text-xs mb-0.5" style={{ color: '#475569' }}>{r.label}</div>
                  <div className="text-sm font-medium text-white">{r.value}</div>
                </div>
              ))}

              {/* Actions */}
              {selected.status === 'pending' && (
                <div className="border-t pt-4 flex flex-col gap-2" style={{ borderColor: '#1e2a3a' }}>
                  <button className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ background: theme.primary, color: '#fff' }}>
                    <CheckCircle2 size={15} /> Mark Processing
                  </button>
                </div>
              )}

              {selected.status === 'processing' && (
                <div className="border-t pt-4 flex flex-col gap-3" style={{ borderColor: '#1e2a3a' }}>
                  <div>
                    <label className="label">Upload Approved Document</label>
                    <div className="border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors"
                      style={{ borderColor: `${theme.primary}40`, background: `${theme.primary}06` }}>
                      <Upload size={20} style={{ color: theme.primary, margin: '0 auto 8px' }} />
                      <div className="text-xs font-medium" style={{ color: theme.primary }}>Click to upload PDF</div>
                      <div className="text-xs mt-1" style={{ color: '#475569' }}>Max 5MB</div>
                    </div>
                  </div>
                  <button className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ background: '#10b981', color: '#fff' }}>
                    <CheckCircle2 size={15} /> Approve & Notify Citizen
                  </button>
                </div>
              )}

              {selected.status === 'approved' && (
                <div className="border-t pt-4 flex gap-2" style={{ borderColor: '#1e2a3a' }}>
                  <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ background: '#111', color: '#e2e8f0', border: '1px solid #1e2a3a' }}>
                    <Eye size={14} /> View Doc
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ background: theme.primary, color: '#fff' }}>
                    <Download size={14} /> Download
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
