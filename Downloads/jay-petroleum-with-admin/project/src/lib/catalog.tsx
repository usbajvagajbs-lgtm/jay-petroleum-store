import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { BRANDS as STATIC_BRANDS } from '@/data';
import { supabase } from '@/lib/supabase';
import { SETTING_FIELDS, type Brand, type Product, type Settings } from '@/lib/types';

const defaultSettings = (): Settings =>
  Object.fromEntries(SETTING_FIELDS.map((f) => [f.key, f.default]));

/** Built-in starter catalogue, used until Supabase is connected. */
const staticBrands = (): Brand[] =>
  STATIC_BRANDS.map((b, bi) => ({
    id: b.id,
    slug: b.id,
    name: b.name,
    label: b.label,
    description: b.description,
    hero_url: b.hero,
    sort_order: bi,
    is_active: true,
    products: b.products.map((p, pi): Product => ({
      id: p.id,
      brand_id: b.id,
      name: p.name,
      category: p.category,
      tag: p.tag ?? '',
      description: p.description,
      details: '',
      image_url: p.image,
      gallery: [],
      specs: [],
      sort_order: pi,
      is_active: true,
    })),
  }));

interface CatalogValue {
  brands: Brand[];
  settings: Settings;
  loading: boolean;
  usingStarterData: boolean;
  error: string | null;
  reload: () => Promise<void>;
}

const CatalogContext = createContext<CatalogValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [settings, setSettings] = useState<Settings>(defaultSettings());
  const [loading, setLoading] = useState(true);
  const [usingStarterData, setUsingStarterData] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!supabase) {
      setBrands(staticBrands());
      setUsingStarterData(true);
      setLoading(false);
      return;
    }
    const [b, p, s] = await Promise.all([
      supabase.from('brands').select('*').order('sort_order').order('name'),
      supabase.from('products').select('*').order('sort_order').order('name'),
      supabase.from('site_settings').select('key,value'),
    ]);
    if (b.error || p.error || s.error) {
      setError((b.error || p.error || s.error)!.message);
      setBrands(staticBrands());
      setUsingStarterData(true);
      setLoading(false);
      return;
    }
    const products = (p.data ?? []) as Product[];
    setBrands(
      ((b.data ?? []) as Omit<Brand, 'products'>[]).map((br) => ({
        ...br,
        products: products
          .filter((x) => x.brand_id === br.id)
          .map((x) => ({
            ...x,
            gallery: Array.isArray(x.gallery) ? x.gallery : [],
            specs: Array.isArray(x.specs) ? x.specs : [],
          })),
      })),
    );
    const merged = defaultSettings();
    for (const row of s.data ?? []) if (row.value !== '') merged[row.key] = row.value;
    setSettings(merged);
    setUsingStarterData(false);
    setError(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const value = useMemo(
    () => ({ brands, settings, loading, usingStarterData, error, reload }),
    [brands, settings, loading, usingStarterData, error, reload],
  );
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider');
  return ctx;
}

/** Store info (phone, address, hours…) with a ready-made WhatsApp link builder. */
export function useStore() {
  const { settings: s, loading } = useCatalog();
  return useMemo(
    () => ({
      loading,
      tagline: s.tagline,
      lead: s.lead,
      phone: s.phone,
      whatsapp: s.whatsapp,
      email: s.email,
      address: s.address,
      mapUrl: s.map_url,
      heroImage: s.hero_image,
      hours: [
        { day: s.hours_1_day, time: s.hours_1_time },
        { day: s.hours_2_day, time: s.hours_2_time },
      ].filter((h) => h.day),
      wa: (text: string) =>
        `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(text)}`,
    }),
    [s, loading],
  );
}
