import { GP_THEMES, MOCK_PANCHAYATS } from '@/lib/mock-data';
import { Plus } from 'lucide-react';

export default function ThemesPage() {
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Theme Studio</h1>
          <p className="text-sm" style={{ color: '#64748b' }}>Manage village color themes for panchayat branding</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: '#4f46e5' }}>
          <Plus size={15} /> Create Theme
        </button>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">
        {GP_THEMES.map(t => {
          const gps = MOCK_PANCHAYATS.filter(p => p.theme === t.key);
          return (
            <div key={t.key} className="rounded-2xl overflow-hidden transition-all hover:scale-[1.01]"
              style={{ background: '#111827', border: '1px solid #1e2a3a' }}>
              {/* Preview header */}
              <div className="h-20 relative" style={{ background: `linear-gradient(135deg, ${t.primary} 0%, ${t.accent} 100%)` }}>
                <div className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.5) 0%, transparent 60%)' }} />
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <div className="text-2xl">{t.emoji}</div>
                  <div className="text-white font-bold text-sm">{t.label}</div>
                </div>
              </div>

              <div className="p-4">
                {/* Color swatches */}
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 h-8 rounded-lg" style={{ background: t.primary }} title="Primary" />
                  <div className="w-8 h-8 rounded-lg" style={{ background: t.accent }} title="Accent" />
                </div>

                {/* Hex codes */}
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-center"
                    style={{ background: '#0a0d14', color: '#64748b', border: '1px solid #1e2a3a' }}>
                    {t.primary}
                  </div>
                  <div className="w-20 px-2.5 py-1.5 rounded-lg text-xs font-mono text-center"
                    style={{ background: '#0a0d14', color: '#64748b', border: '1px solid #1e2a3a' }}>
                    {t.accent}
                  </div>
                </div>

                {/* Used by */}
                <div className="border-t pt-3" style={{ borderColor: '#1e2a3a' }}>
                  <div className="text-xs mb-2" style={{ color: '#475569' }}>USED BY</div>
                  {gps.length > 0 ? (
                    <div className="flex gap-1.5 flex-wrap">
                      {gps.map(gp => (
                        <span key={gp.id} className="text-xs px-2.5 py-1 rounded-full"
                          style={{ background: `${t.primary}18`, color: t.primary, border: `1px solid ${t.primary}30` }}>
                          {gp.nameMr}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs" style={{ color: '#334155' }}>Not assigned</span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-2 rounded-xl text-xs font-semibold"
                    style={{ background: '#1e2a3a', color: '#94a3b8' }}>
                    Edit
                  </button>
                  <button className="flex-1 py-2 rounded-xl text-xs font-semibold"
                    style={{ background: `${t.primary}18`, color: t.primary, border: `1px solid ${t.primary}30` }}>
                    Assign to GP
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Create new */}
        <div className="rounded-2xl flex flex-col items-center justify-center p-8 cursor-pointer transition-all hover:scale-[1.01]"
          style={{ background: '#0d1117', border: '2px dashed #1e2a3a', minHeight: 280 }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
            style={{ background: '#1e1b4b', border: '1px solid #312e81' }}>
            <Plus size={22} color="#818cf8" />
          </div>
          <div className="text-sm font-semibold text-white mb-1">Custom Theme</div>
          <div className="text-xs text-center" style={{ color: '#475569', maxWidth: 140 }}>
            Create a unique village theme
          </div>
        </div>
      </div>
    </div>
  );
}
