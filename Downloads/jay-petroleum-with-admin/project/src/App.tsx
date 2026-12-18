import { useEffect, useState } from 'react';
import {
  ArrowUp,
  BadgeCheck,
  Clock,
  Droplets,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
  User,
  X,
} from 'lucide-react';
import { useStore } from '@/lib/catalog';
import { useAuth } from '@/lib/auth';
import { useRoute } from '@/lib/route';
import AdminApp from '@/pages/admin/AdminApp';
import BrandIndex from '@/components/ProductGrid';
import Reveal from '@/components/Reveal';

const NAV_LINKS = [
  { label: 'Brands', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
}

function Header() {
  const STORE = useStore();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const { isAdmin } = useAuth();
  const account = isAdmin ? { label: 'Admin panel', href: '/admin.html' } : null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.08] bg-black/70 backdrop-blur-xl">
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
            <Droplets className="h-4 w-4" />
          </span>
          <span className="text-base font-bold tracking-tight">
            JAY <span className="grad-text">PETROLEUM</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/55 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {account && (
            <a href={account.href} className="btn btn-ghost hidden text-sm sm:inline-flex">
              <User className="h-3.5 w-3.5" />
              {account.label}
            </a>
          )}
          <a
            href={`tel:+91${STORE.phone}`}
            className="btn btn-ghost hidden text-sm lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" />
            {STORE.phone}
          </a>
          <a
            href={STORE.wa(
              'Hello Jay Petroleum! I have a question about your products.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-white/10 bg-white/[.04] p-2.5 text-white md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`mobile-drawer ${open ? 'open' : ''} md:hidden`}
      >
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        {account && (
          <a href={account.href} onClick={() => setOpen(false)} className="btn btn-ghost mt-3 flex justify-center">
            <User className="h-4 w-4" />
            {account.label}
          </a>
        )}
        <a
          href={`tel:+91${STORE.phone}`}
          className="btn btn-ghost mt-2 flex justify-center"
        >
          <Phone className="h-4 w-4" />
          Call {STORE.phone}
        </a>
        <a
          href={STORE.wa('Hello Jay Petroleum! I have a question about your products.')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-2 flex justify-center"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Us
        </a>
      </div>
      {scrolled && <span className="hidden" aria-hidden />}
    </header>
  );
}

function Hero() {
  const STORE = useStore();
  return (
    <section className="hero" id="top">
      {!STORE.loading && (
        <img src={STORE.heroImage} alt="" aria-hidden className="hero-media" />
      )}
      <div className="hero-scrim" aria-hidden />
      <div className="container hero-inner">
        <p className="eyebrow">{STORE.tagline}</p>
        <h1>
          Genuine auto products that{' '}
          <span className="grad-text">keep your vehicle running strong.</span>
        </h1>
        <p className="lead">{STORE.lead}</p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">
            Browse Brands
          </a>
          <a
            href={STORE.wa('Hello Jay Petroleum! I would like to ask about a product.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

const TRUST = [
  { icon: BadgeCheck, line1: 'Genuine', line2: 'Brands' },
  { icon: Truck, line1: 'Prompt', line2: 'Service' },
  { icon: Wrench, line1: 'Expert', line2: 'Advice' },
  { icon: ShieldCheck, line1: 'Competitive', line2: 'Prices' },
];

function TrustStrip() {
  return (
    <div className="trust">
      <div className="container trust-grid">
        {TRUST.map(({ icon: Icon, line1, line2 }) => (
          <div key={line1} className="trust-item">
            <Icon className="h-5 w-5 flex-none text-white/80" />
            <span>
              {line1}
              <br />
              {line2}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="alt">
      <div className="container about-grid">
        <Reveal className="about-statement">
          <span>Genuine products.</span>
          <span className="grad-text">Expert advice.</span>
          <span>Reliable service.</span>
        </Reveal>
        <Reveal delay={120}>
          <p className="lead mb-6 text-white/60">
            Jay Petroleum is your trusted local supplier of high-quality car
            batteries, engine oils and lubricants. We stock top brands to ensure
            your vehicle runs smoothly and reliably — whether you need a quick
            battery replacement, premium motor oil, or hard-to-find spare parts.
          </p>
          <p className="text-white/60">
            Our knowledgeable staff provides excellent customer care at
            competitive prices. Conveniently located at Vasad Chowkdi, we serve
            both individual car owners and commercial clients.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const WHY_US = [
  {
    icon: BadgeCheck,
    title: 'Genuine products only',
    text: 'Every battery, oil and lubricant comes straight from trusted brands like Livfast, Servo and Castrol.',
    tag: '// 100% original',
  },
  {
    icon: Wrench,
    title: 'Expert advice',
    text: 'Our knowledgeable staff helps you pick the right battery rating and oil grade for your vehicle.',
    tag: '// right-fit guidance',
  },
  {
    icon: Truck,
    title: 'Prompt service',
    text: 'Quick battery replacement and same-day supply for individual and commercial customers.',
    tag: '// fast turnaround',
  },
  {
    icon: Star,
    title: 'Competitive prices',
    text: 'Fair, honest local pricing on everything we stock — no surprises at the counter.',
    tag: '// honest value',
  },
];

function WhyUs() {
  const STORE = useStore();
  return (
    <section id="why-us">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Why choose us</p>
          <h2>
            Service you can <span className="grad-text">rely on</span>
          </h2>
          <p>
            Four reasons car owners and businesses around Vasad keep coming
            back.
          </p>
        </Reveal>
        <div className="services-grid reveal-group">
          {WHY_US.map(({ icon: Icon, title, text, tag }, i) => (
            <Reveal
              key={title}
              delay={i * 70}
              className="reveal-item service-card"
            >
              <div className="icon-wrap">
                <Icon className="h-5 w-5 text-white/85" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="service-tag">{tag}</span>
            </Reveal>
          ))}
        </div>
        <div className="cta-row">
          <h3>
            Your vehicle. Our products.
            <span className="grad-text">A perfect match.</span>
          </h3>
          <a
            href={STORE.wa('Hello Jay Petroleum! I would like to place an order.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MessageCircle className="h-4 w-4" />
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const STORE = useStore();
  return (
    <section id="contact" className="alt">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Visit us</p>
          <h2>
            Come by the shop, or{' '}
            <span className="grad-text">call us today.</span>
          </h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-card">
            <div className="contact-info">
              <a
                href={`tel:+91${STORE.phone}`}
                className="contact-item"
              >
                <Phone className="h-5 w-5 flex-none" />
                <div>
                  <p className="font-semibold text-white">{STORE.phone}</p>
                  <p className="text-sm text-white/50">Tap to call us</p>
                </div>
              </a>
              <a href={`mailto:${STORE.email}`} className="contact-item">
                <Mail className="h-5 w-5 flex-none" />
                <div>
                  <p className="break-all font-semibold text-white">
                    {STORE.email}
                  </p>
                  <p className="text-sm text-white/50">Email us anytime</p>
                </div>
              </a>
              <a
                href={STORE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item"
              >
                <MapPin className="h-5 w-5 flex-none" />
                <div>
                  <p className="font-semibold text-white">{STORE.address}</p>
                  <p className="text-sm text-white/50">
                    View on Google Maps →
                  </p>
                </div>
              </a>
              <div className="contact-item">
                <Clock className="h-5 w-5 flex-none" />
                <div>
                  {STORE.hours.map((h) => (
                    <p key={h.day} className="text-sm text-white/60">
                      <span className="font-semibold text-white/85">
                        {h.day}:
                      </span>{' '}
                      {h.time}
                    </p>
                  ))}
                </div>
              </div>
              <a
                href={STORE.wa('Hello Jay Petroleum! I would like to place an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-2 flex w-full justify-center"
              >
                <MessageCircle className="h-4 w-4" />
                Message us on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="overflow-hidden rounded-3xl border border-white/[.13]">
            <iframe
              title="Jay Petroleum location map"
              src="https://www.google.com/maps?q=Vasad+Chowkdi,+Borsad,+Gujarat+388540&output=embed"
              className="h-full min-h-[360px] w-full"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-row">
        <a href="#top" className="flex items-center gap-2.5 text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-black">
            <Droplets className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-bold tracking-tight">
            JAY <span className="grad-text">PETROLEUM</span>
          </span>
        </a>
        <div className="footer-links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <span className="text-xs text-white/40">
          © {new Date().getFullYear()} Jay Petroleum · Vasad, Gujarat
        </span>
      </div>
    </footer>
  );
}

function ToTop() {
  const scrolled = useScrolled();
  return (
    <button
      className={`to-top ${scrolled ? 'show' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

function WhatsAppFloat() {
  const STORE = useStore();
  return (
    <a
      href={STORE.wa('Hello Jay Petroleum! I would like to place an order.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-600/30 transition hover:scale-105 hover:bg-green-500 active:scale-95 md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

function Home() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <BrandIndex />
        <About />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <ToTop />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  const route = useRoute();
  if (route === '/admin' || route === '/admin.html' || route === '/login') return <AdminApp />;
  return <Home />;
}
