import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/** null when Supabase is not connected yet — the site then shows its built-in starter catalogue. */
export const supabase = url && key ? createClient(url, key) : null;
export const IMAGE_BUCKET = 'site-images';
