import { ArrowRight, CalendarCheck, ChefHat, UtensilsCrossed } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const HERO_IMG =
  'https://images.pexels.com/photos/34307855/pexels-photo-34307855.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function Hero() {
  const stats = useReveal<HTMLDivElement>();

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMG}
          alt=""
          className="h-full w-full object-cover animate-slow-zoom"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/80 via-forest-950/55 to-forest-950/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pt-24 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-gold-500/40 bg-forest-950/40 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-300 backdrop-blur-sm">
            <ChefHat className="h-3.5 w-3.5" aria-hidden />
            Safari Flavors Catering
          </span>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.15] text-ivory sm:text-5xl lg:text-6xl">
            <span className="block animate-fade-up" style={{ animationDelay: '0.15s' }}>
              Exceptional Catering
            </span>
            <span
              className="block animate-fade-up text-gold-400"
              style={{ animationDelay: '0.3s' }}
            >
              for Every Occasion
            </span>
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-ivory/85 sm:text-lg"
            style={{ animationDelay: '0.45s' }}
          >
            From boardroom conferences to beachside weddings, we bring world-class cuisine and
            warm Tanzanian hospitality to your event.
          </p>

          <div
            className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row"
            style={{ animationDelay: '0.6s' }}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-7 py-3.5 text-sm font-semibold text-forest-950 shadow-lg shadow-gold-500/25 transition-all hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-xl"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden />
              Book Your Event
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 px-7 py-3.5 text-sm font-semibold text-ivory backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
            >
              View Our Menu
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>

        {/* Stats */}
        <div
          ref={stats.ref}
          className={`mt-14 grid max-w-2xl grid-cols-3 gap-4 sm:gap-8 reveal ${stats.revealed ? 'revealed' : ''}`}
        >
          {[
            { value: '1,200+', label: 'Events Served' },
            { value: '12', label: 'Years of Experience' },
            { value: '98%', label: 'Happy Clients' },
          ].map((s) => (
            <div key={s.label} className="border-l-2 border-gold-500/60 pl-3 sm:pl-4">
              <div className="font-serif text-2xl font-semibold text-ivory sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-ivory/70 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block">
        <UtensilsCrossed className="h-5 w-5 animate-bounce text-gold-400/80" aria-hidden />
      </div>
    </section>
  );
}
