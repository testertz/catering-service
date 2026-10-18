import { useEffect, useState } from 'react';
import { Globe, Menu as MenuIcon, X, Phone } from 'lucide-react';
import { useLanguage, type Lang } from '@/i18n';

const links = [
  { href: '#home', key: 'nav.home' },
  { href: '#about', key: 'nav.about' },
  { href: '#services', key: 'nav.services' },
  { href: '#menu', key: 'nav.menu' },
  { href: '#gallery', key: 'nav.gallery' },
  { href: '#pricing', key: 'nav.pricing' },
  { href: '#contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || open;

  const toggleLang = (next: Lang) => () => setLang(next);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solid
          ? 'bg-forest-950/95 backdrop-blur-md shadow-lg shadow-forest-950/20'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold-500 text-forest-950 font-serif font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              S
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-semibold text-ivory">
                Safari Flavors
              </span>
              <span className="block text-[11px] uppercase tracking-[0.22em] text-gold-400">
                Catering · Tanzania
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ivory/85 hover:text-gold-400 transition-colors"
              >
                {t(l.key)}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {/* Language toggle */}
            <div className="flex items-center gap-1 rounded-full border border-ivory/20 p-1">
              <Globe className="ml-1.5 h-3.5 w-3.5 text-gold-400" aria-hidden />
              {(['en', 'sw'] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={toggleLang(l)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
                    lang === l
                      ? 'bg-gold-500 text-forest-950'
                      : 'text-ivory/70 hover:text-ivory'
                  }`}
                  aria-pressed={lang === l}
                >
                  {l === 'en' ? 'EN' : 'SW'}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-semibold text-forest-950 shadow-md hover:bg-gold-400 hover:shadow-lg transition-all"
            >
              {t('nav.quote')}
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={toggleLang(lang === 'en' ? 'sw' : 'en')}
              className="flex items-center gap-1.5 rounded-full border border-ivory/20 px-3 py-1.5 text-xs font-semibold text-ivory/90"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5 text-gold-400" aria-hidden />
              {lang === 'en' ? 'SW' : 'EN'}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className="rounded-md p-2 text-ivory hover:bg-ivory/10"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-ivory/10 bg-forest-950/98 backdrop-blur-md">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ivory/90 hover:bg-ivory/10 hover:text-gold-400 transition-colors"
              >
                {t(l.key)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3 text-sm font-semibold text-forest-950"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {t('nav.quote')}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
