import { useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Trash2, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useCatalog } from '@/lib/catalog';
import type { Brand } from '@/lib/types';
import ImageField from './ImageField';

type Draft = Partial<Omit<Brand, 'products'>>;
const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function BrandsAdmin() {
  const { brands, reload, usingStarterData } = useCatalog();
  const [editing, setEditing] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  if (usingStarterData)
    return <p className="admin-card p-6 text-white/60">Connect Supabase and run the setup SQL first — then brands appear here.</p>;

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setEditing((e) => ({ ...e, [k]: v }));

  const save = async () => {
    if (!supabase || !editing) return;
    if (!editing.name?.trim()) return setErr('Brand name is required.');
    setBusy(true);
    setErr('');
    const payload = {
      name: editing.name.trim(),
      slug: slugify(editing.slug || editing.name),
      label: editing.label ?? '',
      description: editing.description ?? '',
      hero_url: editing.hero_url ?? '',
      sort_order: Number(editing.sort_order) || 0,
      is_active: editing.is_active ?? true,
    };
    const { error } = editing.id
      ? await supabase.from('brands').update(payload).eq('id', editing.id)
      : await supabase.from('brands').insert(payload);
    setBusy(false);
    if (error) return setErr(error.message.includes('duplicate') ? 'A brand with this name already exists.' : error.message);
    setEditing(null);
    await reload();
  };

  const remove = async (b: Brand) => {
    if (!supabase) return;
    const n = b.products.length;
    if (!window.confirm(`Delete brand "${b.name}"${n ? ` and its ${n} product(s)` : ''} permanently?`)) return;
    const { error } = await supabase.from('brands').delete().eq('id', b.id);
    if (error) alert(error.message);
    await reload();
  };

  const toggle = async (b: Brand) => {
    if (!supabase) return;
    await supabase.from('brands').update({ is_active: !b.is_active }).eq('id', b.id);
    await reload();
  };

  return (
    <div className="space-y-5">
      <button className="admin-btn primary" onClick={() => { setErr(''); setEditing({ name: '', label: '', description: '', hero_url: '', sort_order: brands.length + 1, is_active: true }); }}>
        <Plus className="h-4 w-4" /> Add brand
      </button>

      <div className="grid gap-3">
        {brands.map((b) => (
          <div key={b.id} className={`admin-card flex items-center gap-4 p-3 ${b.is_active ? '' : 'opacity-50'}`}>
            <div className="h-16 w-24 flex-none overflow-hidden rounded-lg bg-white/[.06]">
              {b.hero_url && <img src={b.hero_url} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{b.name} <span className="text-sm font-normal text-white/45">· {b.label}</span></p>
              <p className="text-xs text-white/50">{b.products.length} products{!b.is_active && ' · hidden'}</p>
            </div>
            <div className="flex flex-none gap-1.5">
              <button className="admin-btn !px-3" onClick={() => void toggle(b)}>{b.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</button>
              <button className="admin-btn !px-3" onClick={() => { setErr(''); setEditing(b); }}><Pencil className="h-4 w-4" /></button>
              <button className="admin-btn danger !px-3" onClick={() => void remove(b)}><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <div className="my-6 w-full max-w-xl rounded-3xl border border-white/15 bg-[#0b0b0b] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold">{editing.id ? 'Edit brand' : 'Add brand'}</h3>
              <button onClick={() => setEditing(null)} className="rounded-lg p-2 text-white/60 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <label className="block text-sm"><span className="mb-1.5 block text-white/60">Brand name *</span>
                <input className="admin-input" value={editing.name ?? ''} onChange={(e) => set('name', e.target.value)} /></label>
              <label className="block text-sm"><span className="mb-1.5 block text-white/60">What it sells (e.g. Car Batteries)</span>
                <input className="admin-input" value={editing.label ?? ''} onChange={(e) => set('label', e.target.value)} /></label>
              <label className="block text-sm"><span className="mb-1.5 block text-white/60">Description</span>
                <textarea className="admin-input" value={editing.description ?? ''} onChange={(e) => set('description', e.target.value)} /></label>
              <ImageField label="Brand banner photo" folder="brands" value={editing.hero_url ?? ''} onChange={(u) => set('hero_url', u)} />
              <label className="block text-sm"><span className="mb-1.5 block text-white/60">Order (smaller number shows first)</span>
                <input type="number" className="admin-input" value={editing.sort_order ?? 0} onChange={(e) => set('sort_order', Number(e.target.value))} /></label>
              <label className="flex items-center gap-3 text-sm">
                <input type="checkbox" className="h-4 w-4" checked={editing.is_active ?? true} onChange={(e) => set('is_active', e.target.checked)} /> Show on website
              </label>
              {err && <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{err}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button className="admin-btn" onClick={() => setEditing(null)}>Cancel</button>
                <button className="admin-btn primary" disabled={busy} onClick={() => void save()}>{busy ? 'Saving…' : 'Save brand'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
