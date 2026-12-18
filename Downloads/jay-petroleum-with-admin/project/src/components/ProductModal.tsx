import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useStore } from '@/lib/catalog';
import type { Brand, Product } from '@/lib/types';

export default function ProductModal({
  product,
  brand,
  onClose,
}: {
  product: Product;
  brand: Brand;
  onClose: () => void;
}) {
  const STORE = useStore();
  const photos = [product.image_url, ...product.gallery].filter(Boolean);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center overflow-y-auto bg-black/85 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="relative w-full max-w-4xl rounded-t-3xl border border-white/15 bg-[#0b0b0b] sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/60 p-2 text-white hover:bg-white/15"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="grid gap-0 md:grid-cols-2">
          <div className="p-4 md:p-6">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-white/[.04]">
              {photos[active] && (
                <img src={photos[active]} alt={product.name} className="h-full w-full object-cover" />
              )}
            </div>
            {photos.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {photos.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setActive(i)}
                    className={`h-16 w-20 flex-none overflow-hidden rounded-lg border-2 ${i === active ? 'border-white' : 'border-transparent opacity-60'}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col p-6 md:py-8 md:pl-2 md:pr-8">
            <p className="eyebrow !mb-2">
              {brand.name}
              {product.category && ` · ${product.category}`}
            </p>
            <h3 className="text-3xl font-bold tracking-tight">{product.name}</h3>
            {product.tag && (
              <span className="mt-3 w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-black">
                {product.tag}
              </span>
            )}
            <p className="mt-4 text-white/70">{product.description}</p>
            {product.details && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-white/55">{product.details}</p>
            )}
            {product.specs.length > 0 && (
              <dl className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 text-sm">
                {product.specs.map((s, i) => (
                  <div key={i} className="flex justify-between gap-4 px-4 py-2.5">
                    <dt className="text-white/50">{s.label}</dt>
                    <dd className="text-right font-medium">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <a
              href={STORE.wa(`Hello Jay Petroleum! I am interested in: ${product.name} (${brand.name}). Please share price and availability.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6 justify-center"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
