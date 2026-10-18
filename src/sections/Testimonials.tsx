import { Quote, Star } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
  type: 'corporate' | 'private';
}

const testimonials: Testimonial[] = [
  {
    name: 'James Mwakasege',
    role: 'Events Manager, NMB Bank',
    quote:
      'They catered our 400-guest annual conference flawlessly — hot food, professional staff, and zero delays. Our favourite corporate partner.',
    rating: 5,
    type: 'corporate',
  },
  {
    name: 'Fatuma Ali',
    role: 'Bride, Dar es Salaam',
    quote:
      'Our wedding menu was a dream. Guests are still talking about the biryani and the live chapati station. Truly five-star service.',
    rating: 5,
    type: 'private',
  },
  {
    name: 'David Kimaro',
    role: 'HR Director, Tigo Tanzania',
    quote:
      'Reliable every single time — from monthly staff lunches to our product launches. Their team understands corporate professionalism.',
    rating: 5,
    type: 'corporate',
  },
  {
    name: 'Neema Mrisho',
    role: 'Birthday Celebration, Mikocheni',
    quote:
      'They turned my mother\u2019s 70th into something magical. Beautiful setup, delicious food, and so warm with our elderly guests.',
    rating: 5,
    type: 'private',
  },
];

export default function Testimonials() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="testimonials" className="bg-forest-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={reveal.ref}
          className={`mx-auto max-w-2xl text-center reveal ${reveal.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
            Testimonials
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-ivory/70">
            Trusted by leading companies and families across Tanzania.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {testimonials.map((tm, i) => (
            <TCard key={tm.name} tm={tm} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TCard({ tm, index }: { tm: Testimonial; index: number }) {
  const reveal = useReveal<HTMLElement>();

  return (
    <figure
      ref={reveal.ref}
      style={{ transitionDelay: `${(index % 2) * 100}ms` }}
      className={`relative flex flex-col rounded-2xl border border-ivory/10 bg-forest-900/60 p-7 transition-all duration-300 hover:border-gold-500/40 reveal ${
        reveal.revealed ? 'revealed' : ''
      }`}
    >
      <Quote className="absolute right-6 top-6 h-8 w-8 text-gold-500/15" aria-hidden />
      <div className="flex gap-1" aria-label={`Rated ${tm.rating} out of 5`}>
        {Array.from({ length: tm.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ivory/85">
        &#8220;{tm.quote}&#8221;
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-ivory/10 pt-4">
        <span
          className={`grid h-10 w-10 place-items-center rounded-full font-serif text-base font-semibold ${
            tm.type === 'corporate'
              ? 'bg-forest-800 text-gold-400'
              : 'bg-gold-500/20 text-gold-400'
          }`}
        >
          {tm.name.charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-semibold text-ivory">{tm.name}</span>
          <span className="block text-xs text-ivory/60">{tm.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
