import { Save, Shield, Bell, Globe } from 'lucide-react';

export default function SuperSettingsPage() {
  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Platform Settings</h1>
        <p className="text-sm" style={{ color: '#64748b' }}>Configure global platform settings and preferences</p>
      </div>
      <div className="flex flex-col gap-6">
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={16} color="#4f46e5" />
            <h2 className="text-sm font-semibold text-white">Platform Info</h2>
          </div>
          <div className="flex flex-col gap-3">
            <div><label className="label">Platform Name</label>
              <input defaultValue="Smart Gram Panchayat" className="input-field" /></div>
            <div><label className="label">Support Email</label>
              <input defaultValue="support@gramtech.in" className="input-field" /></div>
            <div><label className="label">Support Mobile</label>
              <input defaultValue="1800-XXX-XXXX" className="input-field" /></div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <Shield size={16} color="#4f46e5" />
            <h2 className="text-sm font-semibold text-white">Security</h2>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#1e2a3a' }}>
              <div>
                <div className="text-sm font-medium text-white">Require 2FA for Admins</div>
                <div className="text-xs" style={{ color: '#64748b' }}>Enforce two-factor authentication</div>
              </div>
              <div className="w-10 h-6 rounded-full relative cursor-pointer" style={{ background: '#4f46e5' }}>
                <div className="w-4 h-4 rounded-full bg-white absolute top-1 right-1 transition-all" />
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm font-medium text-white">Citizen Registration Approval</div>
                <div className="text-xs" style={{ color: '#64748b' }}>Require GP admin to approve new registrations</div>
              </div>
              <div className="w-10 h-6 rounded-full relative cursor-pointer" style={{ background: '#1e2a3a' }}>
                <div className="w-4 h-4 rounded-full bg-white absolute top-1 left-1 transition-all" />
              </div>
            </div>
          </div>
        </div>
        <button className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white w-fit"
          style={{ background: '#4f46e5' }}>
          <Save size={15} /> Save Changes
        </button>
      </div>
    </div>
  );
}
