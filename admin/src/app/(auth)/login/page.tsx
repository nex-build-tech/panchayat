'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, Shield, Eye, EyeOff, Leaf } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow]         = useState(false);
  const [role, setRole]         = useState<'super' | 'panchayat'>('super');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');

  const DEMO = {
    super:     { email: 'super@gramtech.in',          password: 'admin123', redirect: '/dashboard' },
    panchayat: { email: 'admin@nerle.gram.gov.in',    password: 'nerle123', redirect: '/gp001/dashboard' },
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 800));
    const d = DEMO[role];
    if (email === d.email && password === d.password) {
      router.push(d.redirect);
    } else {
      setError('Invalid credentials. Try the demo account below.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#0a0d14' }}>
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[52%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #0c1a0e 0%, #0f3320 50%, #0a2a1e 100%)' }}>

        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 30% 40%, #1a9f56 0%, transparent 50%), radial-gradient(circle at 80% 80%, #FFB300 0%, transparent 40%)',
        }} />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5"
          style={{ background: '#1a9f56', transform: 'translate(40%, -40%)' }} />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'rgba(26,159,86,0.2)', border: '1px solid rgba(26,159,86,0.4)' }}>
              <Leaf size={24} color="#1a9f56" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">GramAdmin</div>
              <div className="text-xs text-green-400 opacity-70">Smart Gram Panchayat Platform</div>
            </div>
          </div>
        </div>

        {/* Hero text */}
        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Empowering<br />
            <span style={{ color: '#1a9f56' }}>Every Village</span><br />
            with Digital Governance
          </h1>
          <p className="text-base text-green-200 opacity-60 max-w-sm leading-relaxed">
            Manage gram panchayats, serve citizens, and streamline governance operations from one unified platform.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10">
            {[
              { label: 'Gram Panchayats', value: '5+' },
              { label: 'Citizens Served', value: '2K+' },
              { label: 'Documents Issued', value: '142+' },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-4"
                style={{ background: 'rgba(26,159,86,0.08)', border: '1px solid rgba(26,159,86,0.15)' }}>
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-green-400 opacity-60 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-xs opacity-30 text-green-200">🇮🇳 Made in India · Smart Gram Panchayat Platform v1.0</p>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-[420px]">

          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <Leaf size={20} color="#1a9f56" />
            <span className="font-bold text-white">GramAdmin</span>
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
          <p className="text-sm mb-8" style={{ color: '#64748b' }}>Sign in to your admin account</p>

          {/* Role toggle */}
          <div className="flex rounded-xl p-1 mb-6" style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
            {(['super', 'panchayat'] as const).map(r => (
              <button key={r} onClick={() => { setRole(r); setEmail(''); setPassword(''); setError(''); }}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all"
                style={role === r
                  ? { background: '#1e1b4b', color: '#a5b4fc' }
                  : { color: '#475569' }}>
                {r === 'super' ? <Shield size={14} /> : <Building2 size={14} />}
                {r === 'super' ? 'Super Admin' : 'GP Admin'}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={role === 'super' ? 'super@gramtech.in' : 'admin@nerle.gram.gov.in'}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="input-field pr-11"
                  required
                />
                <button type="button" onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: '#475569' }}>
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-lg px-4 py-3 text-sm"
                style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}>
                {error}
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-sm text-white transition-all mt-1"
              style={{ background: loading ? '#1e1b4b' : '#4f46e5' }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-6 rounded-xl p-4" style={{ background: '#0d1520', border: '1px solid #1e2a3a' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: '#475569' }}>DEMO CREDENTIALS</p>
            <div className="flex flex-col gap-1.5">
              <button onClick={() => { setRole('super'); setEmail(DEMO.super.email); setPassword(DEMO.super.password); }}
                className="text-left text-xs py-2 px-3 rounded-lg transition-colors"
                style={{ background: '#111827', color: '#94a3b8' }}>
                <span style={{ color: '#a5b4fc' }}>Super Admin</span>
                {'  '}{DEMO.super.email} / admin123
              </button>
              <button onClick={() => { setRole('panchayat'); setEmail(DEMO.panchayat.email); setPassword(DEMO.panchayat.password); }}
                className="text-left text-xs py-2 px-3 rounded-lg transition-colors"
                style={{ background: '#111827', color: '#94a3b8' }}>
                <span style={{ color: '#86efac' }}>GP Admin (Nerle)</span>
                {'  '}{DEMO.panchayat.email} / nerle123
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
