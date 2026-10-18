import { useState } from 'react';
import { Flame } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

type Category = 'appetizers' | 'mains' | 'desserts' | 'beverages';

interface Dish {
  name: string;
  desc: string;
  price: string;
  category: Category;
  popular?: boolean;
}

const dishes: Dish[] = [
  {
    name: 'Samosa Trio',
    desc: 'Crisp pastries filled with spiced beef, vegetables, or coconut dal — served with tamarind chutney.',
    price: 'TSh 2,500',
    category: 'appetizers',
    popular: true,
  },
  {
    name: 'Mishkaki Beef Skewers',
    desc: 'Char-grilled marinated beef cubes on skewers, basted with coastal spice glaze.',
    price: 'TSh 4,500',
    category: 'appetizers',
  },
  {
    name: 'Kachumbari & Crispy Cassava',
    desc: 'Golden fried cassava with fresh tomato, onion and chilli relish.',
    price: 'TSh 2,000',
    category: 'appetizers',
  },
  {
    name: 'Swahili Chicken Biryani',
    desc: 'Fragrant basmati layered with spiced chicken, saffron, and fried onions — served with kachumbari.',
    price: 'TSh 8,500',
    category: 'mains',
    popular: true,
  },
  {
    name: 'Nyama Choma Platter',
    desc: 'Fire-grilled goat and beef with sides of ugali, sukuma wiki, and kachumbari.',
    price: 'TSh 9,500',
    category: 'mains',
    popular: true,
  },
  {
    name: 'Coconut Fish Curry',
    desc: 'Fresh catch simmered in coconut curry with spices, served with wali (coconut rice).',
    price: 'TSh 8,000',
    category: 'mains',
  },
  {
    name: 'Zanzibar Pilau',
    desc: 'Aromatic spiced rice with beef, potatoes, and peas — a celebration classic.',
    price: 'TSh 7,500',
    category: 'mains',
  },
  {
    name: 'Grilled Vegetable Tagliatelle',
    desc: 'Fresh pasta tossed with char-grilled vegetables, parmesan and herb oil — international favourite.',
    price: 'TSh 7,000',
    category: 'mains',
  },
  {
    name: 'Vitumbua & Honey',
    desc: 'Soft coconut rice pancakes dusted with cinnamon, served warm with honey.',
    price: 'TSh 1,500',
    category: 'desserts',
  },
  {
    name: 'Mango Pudding',
    desc: 'Silky pudding of Tanzanian mangoes with a coconut cream swirl.',
    price: 'TSh 3,000',
    category: 'desserts',
  },
  {
    name: 'Chocolate Fondant',
    desc: 'Warm molten-centre chocolate cake with vanilla ice cream.',
    price: 'TSh 4,000',
    category: 'desserts',
  },
  {
    name: 'Tamarind & Ginger Cooler',
    desc: 'Refreshing house-made cooler with lime and mint.',
    price: 'TSh 1,800',
    category: 'beverages',
  },
  {
    name: 'Passion & Orange Juice',
    desc: 'Fresh-pressed tropical juices, served chilled.',
    price: 'TSh 1,500',
    category: 'beverages',
    popular: true,
  },
  {
    name: 'Spiced Chai & Kahawa',
    desc: 'Traditional cardamom coffee and masala chai, brewed to order.',
    price: 'TSh 1,200',
    category: 'beverages',
  },
];

const cats: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'appetizers', label: 'Appetizers' },
  { id: 'mains', label: 'Main Course' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
];

export default function Menu() {
  const [cat, setCat] = useState<Category | 'all'>('all');
  const header = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();

  const shown = cat === 'all' ? dishes : dishes.filter((d) => d.category === cat);

  return (
    <section id="menu" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          ref={header.ref}
          className={`mx-auto max-w-2xl text-center reveal ${header.revealed ? 'revealed' : ''}`}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
            Our Menu
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Signature Dishes
          </h2>
          <p className="mt-4 text-forest-950/70">
            A curated selection from our full menu — Tanzanian classics alongside international
            favourites.
          </p>
        </div>

        {/* Category tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                cat === c.id
                  ? 'bg-forest-900 text-ivory shadow-md'
                  : 'bg-forest-100 text-forest-800 hover:bg-forest-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Dish grid */}
        <div
          ref={grid.ref}
          className={`mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 reveal ${
            grid.revealed ? 'revealed' : ''
          }`}
        >
          {shown.map((d) => (
            <article
              key={d.name}
              className="group rounded-2xl border border-forest-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-lg font-semibold text-forest-950">{d.name}</h3>
                {d.popular && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-semibold text-gold-700">
                    <Flame className="h-3 w-3" aria-hidden />
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-forest-950/65">{d.desc}</p>
              <div className="mt-4 flex items-center justify-between border-t border-forest-100 pt-3">
                <span className="font-serif text-base font-semibold text-gold-700">{d.price}</span>
                <span className="text-xs font-medium capitalize text-forest-950/40">
                  {d.category}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-7 py-3 text-sm font-semibold text-forest-950 shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-400"
          >
            View Full Menu
          </a>
          <p className="mt-3 text-xs text-forest-950/50">
            Full menu shared with your quote — every menu is customized per event.
          </p>
        </div>
      </div>
    </section>
  );
}
