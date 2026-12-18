import { useMemo, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useCatalog } from '@/lib/catalog';
import type { Product, Spec } from '@/lib/types';
import ImageField from './ImageField';

const blank = (brand_id: string): Partial<Product> => ({
  brand_id, name: '', category: '', tag: '', description: '', details: '',
  image_url: '', gallery: [], specs: [], sort_order: 0, is_active: true,
});

export default function ProductsAdmin() {
  const { brands, reload, usingStarterData } = useCatalog();
  const [brandFilter, setBrandFilter] = useState('all');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const rows = useMemo(
    () =>
      brands
        .filter((b) => brandFilter === 'all' || b.id === brandFilter)
        .flatMap((b) => b.products.map((p) => ({ ...p, brandName: b.name })))
        .filter((p) => !q.trim() || p.name.toLowerCase().includes(q.trim().toLowerCase())),
    [brands, brandFilter, q],
  );

  if (usingStarterData)
    return <p className="admin-card p-6 text-white/60">Connect Supabase and run the setup SQL first — then products appear here.</p>;

  const save = async () => {
    if (!supabase || !editing) return;
    if (!editing.name?.trim()) return setErr('Product name is required.');
    if (!editing.brand_id) return setErr('Choose a brand (add a brand first if the list is empty).');
    setBusy(true);
    setErr('');
    const payload = {
      brand_id: editing.brand_id,
      name: editing.name.trim(),
      category: (editing.category ?? '').trim(),
      tag: (editing.tag ?? '').trim(),
      description: editing.description ?? '',
      details: editing.details ?? '',
      image_url: editing.image_url ?? '',
      gallery: (editing.gallery ?? []).filter(Boolean),
      specs: (editing.specs ?? []).filter((s) => s.label.trim() && s.value.trim()),
      sort_order: Number(editing.sort_order) || 0,
      is_active: editing.is_active ?? true,
    };
    const { error } = editing.id
      ? await supabase.from('products').update(payload).eq('id', editing.id)
      : await supabase.from('products').insert(payload);
    setBusy(false);
    if (error) return setErr(error.message);
    setEditing(null);
    await reload();
  };

  const remove = async (p: Product) => {
    if (!supabase || !window.confirm(`Delete "${p.name}" permanently?`)) return;
    const { error } = await supabase.from('products').delete().eq('id', p.id);
    if (error) alert(error.message);
    await reload();
  };

  const toggle = async (p: Product) => {
    if (!supabase) return;
    await supabase.from('products').update({ is_active: !p.is_active }).eq('id', p.id);
    await reload();
  };

  const set = <K extends keyof Product>(k: K, v: Product[K]) => setEditing((e) => ({ ...e, [k]: v }));
  const setSpec = (i: number, patch: Partial<Spec>) =>
    set('specs', (editing?.specs ?? []).map((s, j) => (j === i ? { ...s, ...patch } : s)));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input className="admin-input !pl-10" placeholder="Search products…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select className="admin-input !w-auto" value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
          <option value="all">All brands</option>
          {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <button className="admin-btn primary" onClick={() => { setErr(''); setEditing(blank(brandFilter !== 'all' ? brandFilter : brands[0]?.id ?? '')); }}>
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      <div className="grid gap-3">
        {rows.length === 0 && <p className="admin-card p-6 text-white/50">No products found.</p>}
        {rows.map((p) => (
          <div key={p.id} className={`admin-card flex items-center gap-4 p-3 ${p.is_active ? '' : 'opacity-50'}`}>
            <div className="h-16 w-20 flex-none overflow-hidden rounded-lg bg-white/[.06]">
              {p.image_url && <img src={p.image_url} alt="" className="h-full w-full object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{p.name}</p>
              <p className="truncate text-xs text-white/50">{p.brandName}{p.category && ` · ${p.category}`}{!p.is_active && ' · hidden'}</p>
            </div>
            <div className="flex flex-none gap-1.5">
              <button className="admin-btn !px-3" onClick={() => void toggle(p)} title={p.is_active ? 'Hide from website' : 'Show on website'}>
                {p.is_active ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              </button>
              <button className="admin-btn !px-3" onClick={() => { setErr(''); setEditing(p); }} title="Edit"><Pencil className="h-4 w-4" /></button>
              <button className="admin-btn danger !px-3" onClick={() => void remove(p)} title="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm">
          <div className="my-6 w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0b0b0b] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-xl font-bold">{editing.id ? 'Edit product' : 'Add product'}</h3>
              <button onClick={() => setEditing(null)} className="rounded-lg p-2 text-white/60 hover:bg-white/10"><X className="h-5 w-5" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm"><span className="mb-1.5 block text-white/60">Brand *</span>
                  <select className="admin-input" value={editing.brand_id ?? ''} onChange={(e) => set('brand_id', e.target.value)}>
                    {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </label>
                <label className="block text-sm"><span className="mb-1.5 block text-white/60">Product name *</span>
                  <input className="admin-input" value={editing.name ?? ''} onChange={(e) => set('name', e.target.value)} />
                </label>
                <label className="block text-sm"><span className="mb-1.5 block text-white/60">Category (e.g. Batteries, Engine Oils)</span>
                  <input className="admin-input" value={editing.category ?? ''} onChange={(e) => set('category', e.target.value)} />
                </label>
                <label className="block text-sm"><span className="mb-1.5 block text-white/60">Badge (e.g. Most popular, New)</span>
                  <input className="admin-input" value={editing.tag ?? ''} onChange={(e) => set('tag', e.target.value)} />
                </label>
              </div>
              <label className="block text-sm"><span className="mb-1.5 block text-white/60">Short description (shown on the card)</span>
                <textarea className="admin-input" value={editing.description ?? ''} onChange={(e) => set('description', e.target.value)} />
              </label>
              <label className="block text-sm"><span className="mb-1.5 block text-white/60">Full details (shown when customer opens the product)</span>
                <textarea className="admin-input !min-h-[140px]" value={editing.details ?? ''} onChange={(e) => set('details', e.target.value)} />
              </label>

              <ImageField label="Main photo" folder="products" value={editing.image_url ?? ''} onChange={(u) => set('image_url', u)} />

              <div className="space-y-3">
                <span className="block text-sm text-white/60">More photos</span>
                {(editing.gallery ?? []).map((g, i) => (
                  <div key={i} className="rounded-xl border border-white/10 p-3">
                    <ImageField folder="products" value={g} onChange={(u) => set('gallery', (editing.gallery ?? []).map((x, j) => (j === i ? u : x)))} />
                    <button type="button" className="admin-btn danger mt-2" onClick={() => set('gallery', (editing.gallery ?? []).filter((_, j) => j !== i))}>
                      <Trash2 className="h-4 w-4" /> Remove this photo slot
                    </button>
                  </div>
                ))}
                <button type="button" className="admin-btn" onClick={() => set('gallery', [...(editing.gallery ?? []), ''])}>
                  <Plus className="h-4 w-4" /> Add another photo
                </button>
              </div>

              <div className="space-y-2">
                <span className="block text-sm text-white/60">Specifications (e.g. Warranty – 48 months, Capacity – 65Ah)</span>
                {(editing.specs ?? []).map((s, i) => (
                  <div key={i} className="flex gap-2">
                    <input className="admin-input" placeholder="Label" value={s.label} onChange={(e) => setSpec(i, { label: e.target.value })} />
                    <input className="admin-input" placeholder="Value" value={s.value} onChange={(e) => setSpec(i, { value: e.target.value })} />
                    <button type="button" className="admin-btn danger !px-3" onClick={() => set('specs', (editing.specs ?? []).filter((_, j) => j !== i))}><X className="h-4 w-4" /></button>
                  </div>
                ))}
                <button type="button" className="admin-btn" onClick={() => set('specs', [...(editing.specs ?? []), { label: '', value: '' }])}>
                  <Plus className="h-4 w-4" /> Add specification
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm"><span className="mb-1.5 block text-white/60">Order (smaller number shows first)</span>
                  <input type="number" className="admin-input" value={editing.sort_order ?? 0} onChange={(e) => set('sort_order', Number(e.target.value))} />
                </label>
                <label className="flex items-center gap-3 pt-6 text-sm">
                  <input type="checkbox" className="h-4 w-4" checked={editing.is_active ?? true} onChange={(e) => set('is_active', e.target.checked)} />
                  Show on website
                </label>
              </div>
              {err && <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{err}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button className="admin-btn" onClick={() => setEditing(null)}>Cancel</button>
                <button className="admin-btn primary" disabled={busy} onClick={() => void save()}>{busy ? 'Saving…' : 'Save product'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
