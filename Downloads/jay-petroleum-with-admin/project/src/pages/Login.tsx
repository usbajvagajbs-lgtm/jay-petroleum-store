import { useState, type FormEvent } from 'react';
import { ArrowLeft, Droplets, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { MAIN_SITE } from '@/lib/site';

/** Admin-only sign in. There is no public sign-up: admin accounts are created by the owner in Supabase. */
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setBusy(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-5 py-16 text-white">
      <div className="w-full max-w-sm">
        <button onClick={() => window.location.assign(MAIN_SITE)} className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Back to website
        </button>
        <div className="rounded-3xl border border-white/[.13] bg-white/[.04] p-8 backdrop-blur-xl">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-black">
              <Droplets className="h-4 w-4" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              JAY PETROLEUM
              <span className="ml-2 rounded-full border border-white/20 px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wider text-white/60">Admin</span>
            </span>
          </div>
          {!supabase ? (
            <p className="text-sm text-white/60">
              The database is not connected yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then reload.
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h1 className="text-2xl font-bold tracking-tight">Admin sign in</h1>
              <label className="block text-sm">
                <span className="mb-1.5 block text-white/60">Email</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="admin-input" />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block text-white/60">Password</span>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" className="admin-input" />
              </label>
              {error && <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
              <button disabled={busy} className="btn btn-primary w-full justify-center disabled:opacity-60">
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                Sign in
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
