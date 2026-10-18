import { Leaf, UserCheck, Clock, SlidersHorizontal } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const features = [
  {
    icon: Leaf,
    title: 'Fresh, Local Ingredients',
    desc: 'Produce sourced daily from Tanzanian farmers and trusted markets.',
  },
  {
    icon: UserCheck,
    title: 'Professional Team',
    desc: 'Trained chefs and servers who bring polish and warmth to every event.',
  },
  {
    icon: Clock,
    title: 'Always on Time',
    desc: 'Strict scheduling and on-site prep mean service starts when you need it.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom Menus',
    desc: 'Menus tailored to your culture, budget, and dietary needs.',
  },
];

export default function WhyUs() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="why-us" className="relative overflow-hidden bg-forest-900 py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-0 pattern-strip opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`mx-auto max-w-2xl text-center reveal ${reveal.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            The Safari Flavors Difference
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ feature, index }: { feature: (typeof features)[number]; index: number }) {
  const item = useReveal<HTMLElement>();
  const Icon = feature.icon;

  return (
    <article
      ref={item.ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      className={`rounded-2xl bg-forest-950/40 p-6 text-center ring-1 ring-ivory/10 transition-all duration-300 hover:ring-gold-500/40 reveal ${
        item.revealed ? 'revealed' : ''
      }`}
    >
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold-500/15 ring-1 ring-gold-500/40">
        <Icon className="h-6 w-6 text-gold-400" aria-hidden />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-ivory">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ivory/70">{feature.desc}</p>
    </article>
  );
}
