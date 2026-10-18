import { useLanguage } from '@/i18n';
import {
  Briefcase,
  PartyPopper,
  UtensilsCrossed,
  Flame,
  Truck,
  Users,
  ArrowRight,
} from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const services = [
  {
    icon: Briefcase,
    title: 'Corporate Catering',
    desc: 'Conferences, board meetings, product launches and office events. Professional, punctual, and tailored to your brand.',
    accent: 'bg-forest-800',
  },
  {
    icon: PartyPopper,
    title: 'Weddings & Celebrations',
    desc: 'Weddings, engagements, birthdays and graduations. Elegant menus and full event-day service for your special day.',
    accent: 'bg-gold-600',
  },
  {
    icon: UtensilsCrossed,
    title: 'Buffet Setup & Service',
    desc: 'Stylish buffet stations with full chafing setups, linen, and attentive serving staff.',
    accent: 'bg-forest-800',
  },
  {
    icon: Flame,
    title: 'Live Cooking Stations',
    desc: 'Nyama choma grills, chapati and stir-fry stations — freshly prepared in front of your guests.',
    accent: 'bg-gold-600',
  },
  {
    icon: Truck,
    title: 'Event Delivery',
    desc: 'On-time delivery of hot, beautifully packed food to offices and venues across the city.',
    accent: 'bg-forest-800',
  },
  {
    icon: Users,
    title: 'Service Staffing',
    desc: 'Trained waiters, bartenders and chefs in crisp professional attire, briefed to your standards.',
    accent: 'bg-gold-600',
  },
];

export default function Services() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-forest-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`mx-auto max-w-2xl text-center reveal ${reveal.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            Our Services
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            Everything Your Event Needs
          </h2>
          <p className="mt-4 text-ivory/70">
            One partner for food, décor coordination, and service staff — so you can focus on your
            guests.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const { t } = useLanguage();
  const reveal = useReveal<HTMLElement>();
  const Icon = service.icon;

  return (
    <article
      ref={reveal.ref}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
      className={`group relative flex flex-col rounded-2xl border border-ivory/10 bg-forest-900/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:bg-forest-900 hover:shadow-xl hover:shadow-forest-950 reveal ${
        reveal.revealed ? 'revealed' : ''
      }`}
    >
      <div
        className={`grid h-12 w-12 place-items-center rounded-xl ${service.accent} text-ivory shadow-md transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <h3 className="mt-5 font-serif text-xl font-semibold text-ivory">{service.title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ivory/70">{service.desc}</p>
      <a
        href="#contact"
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 opacity-80 transition-all hover:gap-2.5 hover:opacity-100"
      >
        {t('services.cta')}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </a>
    </article>
  );
}
