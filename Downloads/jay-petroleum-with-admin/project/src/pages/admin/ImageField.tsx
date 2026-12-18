import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { IMAGE_BUCKET, supabase } from '@/lib/supabase';

/** Upload a photo from phone/computer, or paste a web link. Stores in Supabase Storage. */
export default function ImageField({
  value,
  onChange,
  folder,
  label,
}: {
  value: string;
  onChange: (url: string) => void;
  folder: string;
  label?: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const upload = async (file: File) => {
    if (!supabase) return;
    setErr('');
    if (!file.type.startsWith('image/')) return setErr('Please choose an image file.');
    if (file.size > 5 * 1024 * 1024) return setErr('Photo is too big (max 5 MB).');
    setBusy(true);
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, {
      cacheControl: '31536000',
      contentType: file.type,
    });
    if (error) setErr(error.message);
    else onChange(supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl);
    setBusy(false);
  };

  return (
    <div className="space-y-2">
      {label && <span className="block text-sm text-white/60">{label}</span>}
      <div className="flex items-start gap-3">
        <div className="flex h-24 w-32 flex-none items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[.04]">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-6 w-6 text-white/25" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="admin-btn" disabled={busy} onClick={() => input.current?.click()}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              {value ? 'Change photo' : 'Upload photo'}
            </button>
            {value && (
              <button type="button" className="admin-btn danger" onClick={() => onChange('')}>
                <Trash2 className="h-4 w-4" /> Remove
              </button>
            )}
          </div>
          <input
            className="admin-input !py-2 text-xs"
            placeholder="…or paste an image link (https://)"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          {err && <p className="text-xs text-red-300">{err}</p>}
        </div>
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void upload(f);
          e.target.value = '';
        }}
      />
    </div>
  );
}
