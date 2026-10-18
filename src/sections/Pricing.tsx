import { Check } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

interface Pkg {
  name: string;
  price: string;
  desc: string;
  features: string[];
  popular?: boolean;
}

const packages: Pkg[] = [
  {
    name: 'Essential',
    price: 'TSh 12,000',
    desc: 'Perfect for office meetings and small gatherings.',
    features: [
      '2-course buffet menu',
      'Soft drinks & water',
      'Standard buffet setup',
      'Discreet clearing service',
    ],
  },
  {
    name: 'Premium',
    price: 'TSh 18,000',
    desc: 'Our best-selling package for most events.',
    features: [
      '3-course buffet menu',
      'Full drinks station',
      'Themed décor & linens',
      '2 service staff per 25 guests',
    ],
    popular: true,
  },
  {
    name: 'Signature',
    price: 'TSh 28,000',
    desc: 'Full luxury for weddings and gala events.',
    features: [
      'Plated or live-station dining',
      'Premium beverage service',
      'Event styling & menu tasting',
      'Dedicated event manager',
    ],
  },
];

export default function Pricing() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="pricing" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`mx-auto max-w-2xl text-center reveal ${reveal.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
            Packages
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Transparent Packages
          </h2>
          <p className="mt-4 text-forest-950/70">
            Per-guest pricing that scales with your event. Custom quotes available.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((p, i) => (
            <PkgCard key={p.name} pkg={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PkgCard({ pkg, index }: { pkg: Pkg; index: number }) {
  const reveal = useReveal<HTMLElement>();

  return (
    <article
      ref={reveal.ref}
      style={{ transitionDelay: `${index * 90}ms` }}
      className={`relative flex flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 reveal ${
        reveal.revealed ? 'revealed' : ''
      } ${
        pkg.popular
          ? 'bg-forest-950 text-ivory shadow-2xl shadow-forest-950/30 ring-2 ring-gold-500'
          : 'bg-white text-forest-950 shadow-sm ring-1 ring-forest-100 hover:shadow-lg'
      }`}
    >
      {pkg.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold uppercase tracking-wide text-forest-950 shadow-md">
          Most Popular
        </span>
      )}
      <h3 className="font-serif text-xl font-semibold">{pkg.name}</h3>
      <p className={`mt-1 text-sm ${pkg.popular ? 'text-ivory/70' : 'text-forest-950/60'}`}>
        {pkg.desc}
      </p>
      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-serif text-3xl font-semibold">{pkg.price}</span>
        <span className={`text-sm ${pkg.popular ? 'text-ivory/60' : 'text-forest-950/50'}`}>
          / guest
        </span>
      </div>
      <ul className="mt-6 flex-1 space-y-3">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                pkg.popular ? 'text-gold-400' : 'text-forest-600'
              }`}
              aria-hidden
            />
            <span className={pkg.popular ? 'text-ivory/85' : 'text-forest-950/75'}>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className={`mt-7 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
          pkg.popular
            ? 'bg-gold-500 text-forest-950 shadow-lg shadow-gold-500/25 hover:bg-gold-400'
            : 'bg-forest-900 text-ivory hover:bg-forest-800'
        }`}
      >
        Choose Package
      </a>
    </article>
  );
}
