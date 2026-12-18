import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { useCatalog } from '@/lib/catalog';
import type { Brand, Product } from '@/lib/types';
import ProductModal from '@/components/ProductModal';
import Reveal from '@/components/Reveal';

function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  return (
    <article
      className="product-card cursor-pointer"
      onClick={onOpen}
      onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      tabIndex={0}
      role="button"
      aria-label={`View details of ${product.name}`}
    >
      <div className="product-thumb group">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        {product.tag && <span className="product-flag">{product.tag}</span>}
      </div>
      <div className="product-meta">
        <span className="product-cat">{product.category}</span>
        <h4>{product.name}</h4>
        <p>{product.description}</p>
        <span className="mt-3 inline-block text-sm font-semibold text-white/80">View details →</span>
      </div>
    </article>
  );
}

function BrandPage({
  brand,
  onBack,
}: {
  brand: Brand;
  onBack: () => void;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [open, setOpen] = useState<Product | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(brand.products.map((p) => p.category))),
    [brand],
  );

  const filtered = brand.products.filter((p) => {
    const matchesCategory = category === 'all' || p.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === '' ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="animate-[fadein_.5s_ease]">
      <section className="brand-hero">
        <img src={brand.hero_url} alt="" aria-hidden className="hero-media" />
        <div className="hero-scrim" aria-hidden />
        <div className="container relative z-10 pt-32 pb-16 md:pt-40">
          <button
            onClick={onBack}
            className="btn btn-ghost mb-8"
            aria-label="Back to all brands"
          >
            <ArrowLeft className="h-4 w-4" />
            All Brands
          </button>
          <p className="eyebrow">{brand.label}</p>
          <h1 className="text-5xl font-bold tracking-tight md:text-7xl">
            {brand.name}
          </h1>
          <p className="lead mt-5 max-w-xl">{brand.description}</p>
        </div>
      </section>

      <section className="!pt-10">
        <div className="container">
          <Reveal className="filter-row">
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setCategory('all')}
                className={`filter-btn ${category === 'all' ? 'active' : ''}`}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`filter-btn ${category === c ? 'active' : ''}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative block w-full max-w-xs">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${brand.name} products...`}
                className="w-full rounded-full border border-white/10 bg-white/[.04] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-white/35 focus:border-white/30 focus:outline-none"
              />
            </label>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="work-empty">
              <span className="mono">no match</span>
              Nothing matched your search. Try another product name.
            </div>
          ) : (
            <div className="work-grid reveal-group">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={i * 60} className="reveal-item">
                  <ProductCard product={p} onOpen={() => setOpen(p)} />
                </Reveal>
              ))}
            </div>
          )}

          <div className="cta-row">
            <h3>
              Looking for something specific
              <span className="grad-text">from {brand.name}?</span>
            </h3>
            <a href="#contact" className="btn btn-primary">
              Contact us
            </a>
          </div>
        </div>
      </section>
      {open && <ProductModal product={open} brand={brand} onClose={() => setOpen(null)} />}
    </div>
  );
}

export default function BrandIndex() {
  const { brands, loading } = useCatalog();
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeBrand = brands.find((b) => b.id === activeId) ?? null;

  if (activeBrand) {
    return (
      <BrandPage
        key={activeBrand.id}
        brand={activeBrand}
        onBack={() => {
          setActiveId(null);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <section id="products">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our brands</p>
          <h2>
            Pick a brand to see{' '}
            <span className="grad-text">everything we stock</span>
          </h2>
          <p>
            We are an authorised supplier of trusted names. Click any
            brand below to explore its full range in our store.
          </p>
        </Reveal>

        {loading && <p className="text-center text-white/40">Loading…</p>}
        {!loading && brands.length === 0 && (
          <p className="text-center text-white/40">Brands coming soon.</p>
        )}
        <div className="brand-grid reveal-group">
          {brands.map((brand, i) => (
            <Reveal key={brand.id} delay={i * 90} className="reveal-item">
              <button
                onClick={() => {
                  setActiveId(brand.id);
                  window.scrollTo({ top: 0 });
                }}
                className="brand-card group"
                aria-label={`View all ${brand.name} products`}
              >
                <div className="brand-card-img">
                  <img
                    src={brand.hero_url}
                    alt={brand.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="brand-card-scrim" aria-hidden />
                </div>
                <div className="brand-card-body">
                  <span className="brand-card-label">{brand.label}</span>
                  <h3>{brand.name}</h3>
                  <p>{brand.description}</p>
                  <span className="brand-card-cta">
                    {brand.products.length} products available →
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
