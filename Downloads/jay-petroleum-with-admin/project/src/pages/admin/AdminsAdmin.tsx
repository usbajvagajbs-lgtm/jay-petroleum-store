import { useCallback, useEffect, useState } from 'react';
import { Trash2, UserPlus } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';

interface AdminRow { user_id: string; email: string; created_at: string }

export default function AdminsAdmin() {
  const { session } = useAuth();
  const [rows, setRows] = useState<AdminRow[]>([]);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase.from('admins').select('*').order('created_at');
    setRows((data ?? []) as AdminRow[]);
  }, []);
  useEffect(() => { void load(); }, [load]);

  const add = async () => {
    if (!supabase || !email.trim()) return;
    setBusy(true);
    setMsg(null);
    const { error } = await supabase.rpc('add_admin_by_email', { p_email: email });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: error.message });
    setEmail('');
    setMsg({ ok: true, text: 'Admin added ✓' });
    await load();
  };

  const remove = async (r: AdminRow) => {
    if (!supabase || !window.confirm(`Remove admin access for ${r.email}?`)) return;
    const { error } = await supabase.rpc('remove_admin', { p_user_id: r.user_id });
    if (error) setMsg({ ok: false, text: error.message });
    await load();
  };

  return (
    <div className="space-y-5">
      <div className="admin-card space-y-3 p-5">
        <h3 className="text-lg font-bold">Add another admin</h3>
        <p className="text-sm text-white/55">
          First create the person's login in Supabase: <b>Authentication → Users → Add user → Create new user</b> (tick "Auto Confirm User"), choose their email and password.
          Then enter the same email here to make them an admin. Give them the password and the address <b>/admin</b>.
        </p>
        <div className="flex flex-wrap gap-2">
          <input type="email" className="admin-input !w-auto min-w-[240px] flex-1" placeholder="their-email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="admin-btn primary" disabled={busy} onClick={() => void add()}><UserPlus className="h-4 w-4" /> Make admin</button>
        </div>
        {msg && <p className={`text-sm ${msg.ok ? 'text-emerald-300' : 'text-red-300'}`}>{msg.text}</p>}
      </div>

      <div className="grid gap-3">
        {rows.map((r) => (
          <div key={r.user_id} className="admin-card flex items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{r.email}{r.user_id === session?.user.id && <span className="ml-2 text-xs text-white/45">(you)</span>}</p>
              <p className="text-xs text-white/45">Admin since {new Date(r.created_at).toLocaleDateString()}</p>
            </div>
            {r.user_id !== session?.user.id && (
              <button className="admin-btn danger" onClick={() => void remove(r)}><Trash2 className="h-4 w-4" /> Remove</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
