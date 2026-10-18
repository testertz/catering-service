import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

type EventType = 'corporate' | 'private';

interface GalleryItem {
  src: string;
  caption: string;
  type: EventType;
}

const items: GalleryItem[] = [
  {
    src: 'https://images.pexels.com/photos/8761556/pexels-photo-8761556.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Annual Banking Conference — Dar es Salaam',
    type: 'corporate',
  },
  {
    src: 'https://images.pexels.com/photos/35985211/pexels-photo-35985211.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Garden Wedding Reception — Bagamoyo',
    type: 'private',
  },
  {
    src: 'https://images.pexels.com/photos/38598141/pexels-photo-38598141.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Executive Breakfast Briefing — Mikocheni',
    type: 'corporate',
  },
  {
    src: 'https://images.pexels.com/photos/38602968/pexels-photo-38602968.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Nyama Choma Live Station — Corporate Family Day',
    type: 'corporate',
  },
  {
    src: 'https://images.pexels.com/photos/32333371/pexels-photo-32333371.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: '30th Birthday Celebration — Masaki',
    type: 'private',
  },
  {
    src: 'https://images.pexels.com/photos/31972322/pexels-photo-31972322.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Dessert Table Design — Engagement Party',
    type: 'private',
  },
  {
    src: 'https://images.pexels.com/photos/7648311/pexels-photo-7648311.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Product Launch Refreshments — CBD',
    type: 'corporate',
  },
  {
    src: 'https://images.pexels.com/photos/9644360/pexels-photo-9644360.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Beachfront Wedding Dinner — Kigamboni',
    type: 'private',
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState<EventType | 'all'>('all');
  const header = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();

  const shown = filter === 'all' ? items : items.filter((i) => i.type === filter);

  return (
    <section id="gallery" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={header.ref}
          className={`mx-auto max-w-2xl text-center reveal ${header.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
            Our Work
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Recent Events
          </h2>
          <p className="mt-4 text-forest-950/70">
            A glimpse of the events we have had the honour to serve.
          </p>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {(
            [
              { id: 'all', label: 'All Events' },
              { id: 'corporate', label: 'Corporate' },
              { id: 'private', label: 'Private' },
            ] as { id: EventType | 'all'; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                filter === f.id
                  ? 'bg-forest-900 text-ivory shadow-md'
                  : 'bg-forest-100 text-forest-800 hover:bg-forest-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          ref={grid.ref}
          className={`mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 reveal ${
            grid.revealed ? 'revealed' : ''
          }`}
        >
          {shown.map((item) => (
            <figure
              key={item.caption}
              className="group relative overflow-hidden rounded-2xl shadow-sm"
            >
              <img
                src={item.src}
                alt={item.caption}
                className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/90 to-transparent p-4 pt-10 text-sm font-medium text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.caption}
              </figcaption>
              <span
                className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  item.type === 'corporate'
                    ? 'bg-forest-900/85 text-ivory'
                    : 'bg-gold-500/90 text-forest-950'
                }`}
              >
                {item.type === 'corporate' ? 'Corporate' : 'Private'}
              </span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
