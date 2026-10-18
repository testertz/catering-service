import { Facebook, Instagram, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { useLanguage, type Lang } from '@/i18n';

export default function Footer() {
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: '#about', key: 'nav.about' },
    { href: '#services', key: 'nav.services' },
    { href: '#menu', key: 'nav.menu' },
    { href: '#gallery', key: 'nav.gallery' },
    { href: '#pricing', key: 'nav.pricing' },
    { href: '#contact', key: 'nav.contact' },
  ];

  return (
    <footer className="bg-forest-950 text-ivory">
      <div className="h-1.5 w-full pattern-strip bg-forest-900" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold-500 text-forest-950 font-serif font-bold text-xl">
                S
              </span>
              <span className="font-serif text-lg font-semibold">Safari Flavors</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">{t('footer.about')}</p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Mail, label: 'Email' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href={label === 'Email' ? 'mailto:info@safariflavors.co.tz' : '#'}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold-400 hover:text-gold-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              {t('footer.quick')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-ivory/70 transition-colors hover:text-gold-400"
                  >
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              {t('footer.contact')}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <span>{t('contact.info.address')}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <a href="tel:+255712345678" className="hover:text-gold-400">
                  +255 712 345 678
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <a href="mailto:info@safariflavors.co.tz" className="hover:text-gold-400">
                  info@safariflavors.co.tz
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden />
                <span>{t('contact.info.hours')}</span>
              </li>
            </ul>
          </div>

          {/* Language */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold-400">
              {t('footer.follow')}
            </h3>
            <div className="mt-4 flex items-center gap-1 rounded-full border border-ivory/15 p-1 w-fit">
              {(['en', 'sw'] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase transition-colors ${
                    lang === l ? 'bg-gold-500 text-forest-950' : 'text-ivory/70 hover:text-ivory'
                  }`}
                >
                  {l === 'en' ? 'English' : 'Kiswahili'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-6 text-center text-xs text-ivory/50">
          © {new Date().getFullYear()} Safari Flavors Catering Ltd · {t('footer.rights')}
        </div>
      </div>
    </footer>
  );
}
