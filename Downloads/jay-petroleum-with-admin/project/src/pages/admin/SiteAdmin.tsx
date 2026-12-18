import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useCatalog } from '@/lib/catalog';
import { SETTING_FIELDS } from '@/lib/types';
import ImageField from './ImageField';

export default function SiteAdmin() {
  const { settings, reload, usingStarterData } = useCatalog();
  const [form, setForm] = useState(settings);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => setForm(settings), [settings]);

  if (usingStarterData)
    return <p className="admin-card p-6 text-white/60">Connect Supabase and run the setup SQL first.</p>;

  const save = async () => {
    if (!supabase) return;
    setBusy(true);
    setMsg('');
    const rows = SETTING_FIELDS.map((f) => ({ key: f.key, value: form[f.key] ?? '', updated_at: new Date().toISOString() }));
    const { error } = await supabase.from('site_settings').upsert(rows, { onConflict: 'key' });
    setBusy(false);
    if (error) return setMsg(error.message);
    setMsg('Saved ✓');
    await reload();
  };

  return (
    <div className="space-y-6">
      {(['Photos', 'Store info', 'Opening hours'] as const).map((g) => (
        <section key={g} className="admin-card space-y-4 p-5">
          <h3 className="text-lg font-bold">{g}</h3>
          {SETTING_FIELDS.filter((f) => f.group === g).map((f) =>
            f.type === 'image' ? (
              <ImageField key={f.key} label={f.label} folder="site" value={form[f.key] ?? ''} onChange={(u) => setForm({ ...form, [f.key]: u })} />
            ) : (
              <label key={f.key} className="block text-sm">
                <span className="mb-1.5 block text-white/60">{f.label}</span>
                {f.type === 'textarea' ? (
                  <textarea className="admin-input" value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                ) : (
                  <input className="admin-input" value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                )}
              </label>
            ),
          )}
        </section>
      ))}
      <div className="flex items-center gap-3">
        <button className="admin-btn primary" disabled={busy} onClick={() => void save()}>{busy ? 'Saving…' : 'Save changes'}</button>
        {msg && <span className="text-sm text-white/60">{msg}</span>}
      </div>
    </div>
  );
}
