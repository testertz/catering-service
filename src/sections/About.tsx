import { Award, Quote, Target } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const ABOUT_IMG =
  'https://images.pexels.com/photos/2977515/pexels-photo-2977515.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function About() {
  const img = useReveal<HTMLDivElement>();
  const text = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Image side */}
        <div
          ref={img.ref}
          className={`relative reveal ${img.revealed ? 'revealed' : ''}`}
        >
          <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-gold-500/30" />
          <img
            src={ABOUT_IMG}
            alt="Our chefs preparing dishes in a professional kitchen"
            className="relative h-[420px] w-full rounded-3xl object-cover shadow-2xl shadow-forest-950/20 sm:h-[500px]"
            loading="lazy"
          />
          <div className="absolute -bottom-6 -right-3 rounded-2xl bg-forest-900 px-6 py-4 text-ivory shadow-xl sm:-right-6">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-gold-400" aria-hidden />
              <div>
                <div className="font-serif text-xl font-semibold">12+ Years</div>
                <div className="text-xs text-ivory/70">of Culinary Excellence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Text side */}
        <div ref={text.ref} className={`reveal ${text.revealed ? 'revealed' : ''}`}>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
            About Us
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-forest-950 sm:text-4xl">
            A Taste of Tanzania, Served with Pride
          </h2>
          <p className="mt-5 leading-relaxed text-forest-950/75">
            Founded in Dar es Salaam, Safari Flavors Catering grew from a family kitchen into one
            of Tanzania&#8217;s most trusted catering companies. We believe every gathering
            deserves food that tells a story — the rich spices of Zanzibar, the warmth of coastal
            hospitality, and the precision of international fine dining.
          </p>
          <p className="mt-4 leading-relaxed text-forest-950/75">
            Our chefs blend treasured Tanzanian recipes with global cuisine, sourcing fresh
            ingredients from local farmers and markets. Whether you host fifty guests or two
            thousand, we deliver the same promise: impeccable flavour, flawless service, and an
            event your guests will remember.
          </p>

          <div className="mt-7 rounded-2xl border border-gold-500/25 bg-gold-50 p-5">
            <div className="flex items-center gap-2.5">
              <Target className="h-5 w-5 text-gold-600" aria-hidden />
              <h3 className="font-semibold text-forest-950">Our Mission</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-forest-950/75">
              To make every Tanzanian celebration and corporate gathering unforgettable through
              exceptional food, professional service, and genuine hospitality.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-forest-800 px-4 py-2 text-xs font-medium text-ivory">
              Corporate Events
            </span>
            <span className="rounded-full bg-forest-800 px-4 py-2 text-xs font-medium text-ivory">
              Weddings
            </span>
            <span className="rounded-full bg-forest-800 px-4 py-2 text-xs font-medium text-ivory">
              Private Celebrations
            </span>
          </div>
        </div>
      </div>

      {/* decorative quote mark */}
      <Quote
        className="pointer-events-none absolute -top-8 right-8 h-40 w-40 text-gold-500/5"
        aria-hidden
      />
    </section>
  );
}
