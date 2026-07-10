'use client';
import { useState } from 'react';
import { Plus, Bell, Clock, Eye, Trash2, Send } from 'lucide-react';
import { useParams } from 'next/navigation';
import { MOCK_NOTICES, MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

const CATEGORIES = ['General', 'Water', 'Road', 'Health', 'Scheme', 'Meeting', 'Tax', 'Emergency'];

export default function NoticesPage() {
  const params   = useParams<{ gpId: string }>();
  const gpId     = params?.gpId ?? 'gp001';
  const gp       = MOCK_PANCHAYATS.find(p => p.id === gpId) ?? MOCK_PANCHAYATS[0];
  const theme    = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];
  const notices  = MOCK_NOTICES.filter(n => n.gpId === gpId);
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ title: '', body: '', category: 'General', schedule: '' });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Notice Board</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>
            {notices.filter(n => n.isPublished).length} published · {notices.filter(n => !n.isPublished).length} scheduled
          </p>
        </div>
        <button onClick={() => setShowNew(!showNew)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: theme.primary }}>
          <Plus size={15} /> Create Notice
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Notice list */}
        <div className="xl:col-span-2 flex flex-col gap-4">
          {notices.map(n => (
            <div key={n.id} className="rounded-2xl p-5 transition-all hover:scale-[1.005]"
              style={{ background: '#111827', border: `1px solid ${n.isPublished ? '#1e2a3a' : '#2d2a00'}` }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                    style={{ background: `${theme.primary}18`, color: theme.primary }}>{n.category}</span>
                  <span className={`status-badge ${n.isPublished
                    ? 'bg-green-500/10 text-green-400 border-green-500/20'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/20'}`}>
                    {n.isPublished ? 'Published' : 'Scheduled'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 rounded-lg" style={{ background: '#1e2a3a' }}><Eye size={13} style={{ color: '#64748b' }} /></button>
                  <button className="p-1.5 rounded-lg" style={{ background: '#1e2a3a' }}><Trash2 size={13} style={{ color: '#64748b' }} /></button>
                </div>
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{n.title}</h3>
              <p className="text-sm leading-relaxed mb-3" style={{ color: '#64748b' }}>{n.body}</p>
              <div className="flex items-center gap-2 text-xs" style={{ color: '#475569' }}>
                {n.isPublished ? (
                  <><Bell size={11} /> Published {formatDate(n.publishedAt)}</>
                ) : (
                  <><Clock size={11} /> Scheduled for {formatDate(n.scheduledFor ?? '')}</>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* New notice form */}
        {showNew ? (
          <div className="rounded-2xl p-5 sticky top-8" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            <h3 className="text-sm font-semibold text-white mb-4">New Notice</h3>
            <div className="flex flex-col gap-4">
              <div>
                <label className="label">Title *</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="Notice heading" className="input-field" />
              </div>
              <div>
                <label className="label">Body *</label>
                <textarea value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))}
                  placeholder="Full notice content..." rows={5}
                  className="input-field resize-none" style={{ height: 'auto' }} />
              </div>
              <div>
                <label className="label">Category</label>
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="input-field">
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Schedule (optional)</label>
                <input type="datetime-local" value={form.schedule}
                  onChange={e => setForm(f => ({ ...f, schedule: e.target.value }))}
                  className="input-field" />
                <p className="text-xs mt-1" style={{ color: '#475569' }}>Leave blank to publish immediately</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowNew(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                  style={{ background: '#1e2a3a', color: '#94a3b8' }}>
                  Cancel
                </button>
                <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-1.5"
                  style={{ background: theme.primary }}>
                  <Send size={13} /> {form.schedule ? 'Schedule' : 'Publish'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl p-6 sticky top-8 flex flex-col items-center justify-center text-center"
            style={{ background: '#0d1117', border: '2px dashed #1e2a3a', minHeight: 240 }}>
            <Bell size={28} style={{ color: '#334155', marginBottom: 12 }} />
            <div className="text-sm font-semibold text-white mb-1">Create a Notice</div>
            <div className="text-xs mb-4" style={{ color: '#475569' }}>Publish announcements to all citizens</div>
            <button onClick={() => setShowNew(true)}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: theme.primary }}>
              + New Notice
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
