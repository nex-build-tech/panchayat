'use client';
import { useParams } from 'next/navigation';
import { Save, Palette } from 'lucide-react';
import { MOCK_PANCHAYATS, GP_THEMES } from '@/lib/mock-data';

export default function GPSettingsPage() {
  const params = useParams<{ gpId: string }>();
  const gpId   = params?.gpId ?? 'gp001';
  const gp     = MOCK_PANCHAYATS.find(p => p.id === gpId) ?? MOCK_PANCHAYATS[0];
  const theme  = GP_THEMES.find(t => t.key === gp.theme) ?? GP_THEMES[3];

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">GP Settings</h1>
        <p className="text-sm" style={{ color: '#64748b' }}>Manage your gram panchayat profile and preferences</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Village info card */}
        <div className="card">
          <h2 className="text-sm font-semibold text-white mb-5">Village Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Village Name (Marathi)</label>
              <input defaultValue={gp.nameMr} className="input-field" /></div>
            <div><label className="label">Village Name (English)</label>
              <input defaultValue={gp.name} className="input-field" /></div>
            <div><label className="label">Taluka</label>
              <input defaultValue={gp.taluka} className="input-field" /></div>
            <div><label className="label">District</label>
              <input defaultValue={gp.district} className="input-field" /></div>
            <div className="col-span-2">
              <label className="label">GP Code</label>
              <input defaultValue={gp.gpCode} className="input-field font-mono" disabled style={{ opacity: 0.6 }} />
            </div>
          </div>
        </div>

        {/* Theme card */}
        <div className="card">
          <h2 className="text-sm font-semibold text-white mb-2">Theme</h2>
          <p className="text-xs mb-4" style={{ color: '#64748b' }}>Contact Super Admin to change the village theme</p>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{ background: `${theme.primary}12`, border: `1px solid ${theme.primary}30` }}>
            <div className="w-8 h-8 rounded-xl" style={{ background: theme.primary }} />
            <div>
              <div className="text-sm font-semibold text-white">{theme.emoji} {theme.label}</div>
              <div className="text-xs" style={{ color: '#64748b' }}>Current theme</div>
            </div>
            <div className="ml-auto">
              <Palette size={16} style={{ color: theme.primary }} />
            </div>
          </div>
        </div>

        {/* Admin info */}
        <div className="card">
          <h2 className="text-sm font-semibold text-white mb-5">Admin Account</h2>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Name</label>
              <input defaultValue={gp.adminName} className="input-field" /></div>
            <div><label className="label">Mobile</label>
              <input defaultValue={gp.adminMobile} className="input-field" /></div>
            <div className="col-span-2">
              <label className="label">Email</label>
              <input defaultValue={gp.adminEmail} className="input-field" /></div>
            <div className="col-span-2">
              <label className="label">New Password</label>
              <input type="password" placeholder="Leave blank to keep current" className="input-field" /></div>
          </div>
        </div>

        <button className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white w-fit"
          style={{ background: theme.primary }}>
          <Save size={15} /> Save Changes
        </button>
      </div>
    </div>
  );
}
