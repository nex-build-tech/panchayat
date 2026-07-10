'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ChevronRight, Building2, Palette, User, Wrench, Rocket } from 'lucide-react';
import { GP_THEMES } from '@/lib/mock-data';

const STEPS = [
  { id: 1, label: 'Village Info',    icon: Building2, desc: 'Basic panchayat details' },
  { id: 2, label: 'Theme',          icon: Palette,   desc: 'Visual identity' },
  { id: 3, label: 'Admin Account',  icon: User,      desc: 'Secretary credentials' },
  { id: 4, label: 'Services',       icon: Wrench,    desc: 'Enable services & fees' },
  { id: 5, label: 'Go Live',        icon: Rocket,    desc: 'Review & activate' },
];

const SERVICES = [
  { id: 'birth',    label: 'Birth Certificate',     fee: 50 },
  { id: 'death',    label: 'Death Certificate',     fee: 50 },
  { id: 'income',   label: 'Income Certificate',    fee: 30 },
  { id: 'residence',label: 'Residence Certificate', fee: 30 },
  { id: 'property', label: 'Property Certificate',  fee: 100 },
  { id: 'water',    label: 'Water Connection',      fee: 500 },
];

export default function OnboardNewGP() {
  const router  = useRouter();
  const [step,  setStep]  = useState(1);
  const [theme, setTheme] = useState('forestGreen');
  const [enabledServices, setEnabledServices] = useState<string[]>(['birth','death','income','residence']);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    nameMr: '', name: '', taluka: '', district: '', gpCode: '',
    adminName: '', adminMobile: '', adminEmail: '', adminPassword: '',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const selectedTheme = GP_THEMES.find(t => t.key === theme)!;

  if (submitted) {
    return (
      <div className="p-8 flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(16,185,129,0.1)', border: '2px solid #10b981' }}>
            <Check size={36} color="#10b981" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">GP Successfully Onboarded!</h2>
          <p className="text-sm mb-2" style={{ color: '#64748b' }}>
            <span className="font-semibold text-white">{form.nameMr || 'New'} Gram Panchayat</span> is now live on the platform.
          </p>
          <p className="text-xs mb-8" style={{ color: '#475569' }}>
            Admin credentials sent to {form.adminEmail || 'admin email'}
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => router.push('/panchayats')}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold"
              style={{ background: '#111827', color: '#e2e8f0', border: '1px solid #1e2a3a' }}>
              Back to List
            </button>
            <button onClick={() => router.push('/dashboard')}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: '#4f46e5' }}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Onboard New Gram Panchayat</h1>
        <p className="text-sm" style={{ color: '#64748b' }}>Complete 5 steps to register a new GP on the platform</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {STEPS.map((s, i) => {
          const done   = step > s.id;
          const active = step === s.id;
          return (
            <div key={s.id} className="flex items-center gap-2 flex-shrink-0">
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl"
                style={{
                  background: done ? 'rgba(16,185,129,0.1)' : active ? '#1e1b4b' : '#111827',
                  border: `1px solid ${done ? '#10b981' : active ? '#4f46e5' : '#1e2a3a'}`,
                }}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: done ? '#10b981' : active ? '#4f46e5' : '#1e2a3a',
                    color: done || active ? '#fff' : '#475569',
                  }}>
                  {done ? <Check size={12} /> : s.id}
                </div>
                <div>
                  <div className="text-xs font-semibold"
                    style={{ color: done ? '#10b981' : active ? '#a5b4fc' : '#475569' }}>
                    {s.label}
                  </div>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <ChevronRight size={14} style={{ color: '#334155', flexShrink: 0 }} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="max-w-2xl">
        <div className="rounded-2xl p-6" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>

          {/* Step 1 — Village Info */}
          {step === 1 && (
            <div>
              <h2 className="text-lg font-bold text-white mb-5">Village Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Village Name (Marathi) *</label>
                  <input value={form.nameMr} onChange={set('nameMr')} placeholder="नेर्ले" className="input-field" />
                </div>
                <div>
                  <label className="label">Village Name (English) *</label>
                  <input value={form.name} onChange={set('name')} placeholder="Nerle" className="input-field" />
                </div>
                <div>
                  <label className="label">Taluka *</label>
                  <input value={form.taluka} onChange={set('taluka')} placeholder="Valva-Islampur" className="input-field" />
                </div>
                <div>
                  <label className="label">District *</label>
                  <input value={form.district} onChange={set('district')} placeholder="Sangli" className="input-field" />
                </div>
                <div className="col-span-2">
                  <label className="label">GP Code *</label>
                  <input value={form.gpCode} onChange={set('gpCode')} placeholder="MH-SNG-VLV-001" className="input-field font-mono" />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 — Theme */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-white mb-2">Select Village Theme</h2>
              <p className="text-sm mb-5" style={{ color: '#64748b' }}>This color theme will brand the mobile app and admin panel for this GP</p>
              <div className="grid grid-cols-3 gap-3">
                {GP_THEMES.map(t => (
                  <button key={t.key} onClick={() => setTheme(t.key)}
                    className="text-left p-4 rounded-xl transition-all"
                    style={{
                      background: theme === t.key ? `${t.primary}18` : '#0a0d14',
                      border: `2px solid ${theme === t.key ? t.primary : '#1e2a3a'}`,
                    }}>
                    <div className="flex gap-2 mb-3">
                      <div className="h-4 flex-1 rounded" style={{ background: t.primary }} />
                      <div className="h-4 w-6 rounded" style={{ background: t.accent }} />
                    </div>
                    <div className="text-xs font-semibold text-white">{t.emoji} {t.label}</div>
                    {theme === t.key && (
                      <div className="flex items-center gap-1 mt-1">
                        <Check size={10} style={{ color: t.primary }} />
                        <span className="text-xs font-medium" style={{ color: t.primary }}>Selected</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              {/* Preview */}
              <div className="mt-5 rounded-xl overflow-hidden" style={{ border: '1px solid #1e2a3a' }}>
                <div className="h-1.5" style={{ background: selectedTheme.primary }} />
                <div className="p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: selectedTheme.primary }}>GP</div>
                  <div>
                    <div className="text-sm font-bold text-white">{form.nameMr || 'Village'} GP</div>
                    <div className="text-xs" style={{ color: selectedTheme.primary }}>{selectedTheme.emoji} {selectedTheme.label}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3 — Admin Account */}
          {step === 3 && (
            <div>
              <h2 className="text-lg font-bold text-white mb-5">Admin Account Setup</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="label">Secretary / Admin Name *</label>
                  <input value={form.adminName} onChange={set('adminName')} placeholder="Ramesh Patil" className="input-field" />
                </div>
                <div>
                  <label className="label">Mobile Number *</label>
                  <input value={form.adminMobile} onChange={set('adminMobile')} placeholder="9876543210" className="input-field" />
                </div>
                <div>
                  <label className="label">Email Address *</label>
                  <input value={form.adminEmail} onChange={set('adminEmail')} placeholder="admin@nerle.gram.gov.in" className="input-field" />
                </div>
                <div className="col-span-2">
                  <label className="label">Temporary Password *</label>
                  <input type="password" value={form.adminPassword} onChange={set('adminPassword')} placeholder="Min 8 characters" className="input-field" />
                  <p className="text-xs mt-1.5" style={{ color: '#475569' }}>Admin will be prompted to change on first login</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 — Services */}
          {step === 4 && (
            <div>
              <h2 className="text-lg font-bold text-white mb-2">Services & Fees</h2>
              <p className="text-sm mb-5" style={{ color: '#64748b' }}>Enable services available to citizens in this panchayat</p>
              <div className="flex flex-col gap-3">
                {SERVICES.map(s => {
                  const on = enabledServices.includes(s.id);
                  return (
                    <div key={s.id}
                      className="flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all"
                      style={{
                        background: on ? 'rgba(79,70,229,0.08)' : '#0a0d14',
                        border: `1px solid ${on ? '#4f46e5' : '#1e2a3a'}`,
                      }}
                      onClick={() => setEnabledServices(p =>
                        p.includes(s.id) ? p.filter(x => x !== s.id) : [...p, s.id]
                      )}>
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded flex items-center justify-center"
                          style={{ background: on ? '#4f46e5' : '#1e2a3a', border: `1px solid ${on ? '#4f46e5' : '#334155'}` }}>
                          {on && <Check size={11} color="#fff" />}
                        </div>
                        <span className="text-sm font-medium text-white">{s.label}</span>
                      </div>
                      <span className="text-sm font-semibold" style={{ color: on ? '#4f46e5' : '#475569' }}>₹{s.fee}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5 — Review */}
          {step === 5 && (
            <div>
              <h2 className="text-lg font-bold text-white mb-5">Review & Go Live</h2>
              <div className="flex flex-col gap-4">
                {[
                  { label: 'Village', value: `${form.nameMr} (${form.name || 'Not set'})` },
                  { label: 'Location', value: `${form.taluka || 'Not set'} · ${form.district || 'Not set'}` },
                  { label: 'GP Code', value: form.gpCode || 'Not set' },
                  { label: 'Theme', value: `${selectedTheme.emoji} ${selectedTheme.label}` },
                  { label: 'Admin', value: `${form.adminName || 'Not set'} (${form.adminEmail || 'No email'})` },
                  { label: 'Services', value: `${enabledServices.length} services enabled` },
                ].map(r => (
                  <div key={r.label} className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#1e2a3a' }}>
                    <span className="text-sm" style={{ color: '#64748b' }}>{r.label}</span>
                    <span className="text-sm font-medium text-white">{r.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl p-4" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <p className="text-xs" style={{ color: '#6ee7b7' }}>
                  ✓ Once activated, the GP will appear in the mobile app and citizens can register.
                  Admin credentials will be sent via SMS to {form.adminMobile || 'the registered mobile'}.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-5">
          <button onClick={() => step > 1 && setStep(s => s - 1)}
            disabled={step === 1}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style={{ background: '#111827', color: step === 1 ? '#334155' : '#e2e8f0', border: '1px solid #1e2a3a' }}>
            ← Previous
          </button>
          <span className="text-xs" style={{ color: '#475569' }}>Step {step} of {STEPS.length}</span>
          {step < 5 ? (
            <button onClick={() => setStep(s => s + 1)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: '#4f46e5' }}>
              Next Step →
            </button>
          ) : (
            <button onClick={() => setSubmitted(true)}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white flex items-center gap-2"
              style={{ background: '#10b981' }}>
              <Rocket size={15} /> Activate GP
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
