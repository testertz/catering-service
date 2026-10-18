import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'sw';

type Dict = Record<string, string>;

const en: Dict = {
  'nav.home': 'Home',
  'nav.about': 'About Us',
  'nav.services': 'Services',
  'nav.menu': 'Menu',
  'nav.gallery': 'Gallery',
  'nav.pricing': 'Packages',
  'nav.contact': 'Contact',
  'nav.book': 'Book Now',
  'nav.quote': 'Request a Quote',

  'hero.badge': 'Tanzania\u2019s Premium Catering Partner',
  'hero.title1': 'Exceptional Catering for',
  'hero.title2': 'Every Occasion',
  'hero.subtitle':
    'From boardroom conferences to beachside weddings, we bring world-class cuisine and warm Tanzanian hospitality to your event.',
  'hero.cta.book': 'Book Your Event',
  'hero.cta.menu': 'View Our Menu',
  'hero.stat1': 'Events Served',
  'hero.stat2': 'Years of Experience',
  'hero.stat3': 'Happy Clients',

  'about.eyebrow': 'About Us',
  'about.title': 'A Taste of Tanzania, Served with Pride',
  'about.p1':
    'Founded in Dar es Salaam, Safari Flavors Catering grew from a family kitchen into one of Tanzania\u2019s most trusted catering companies. We believe every gathering deserves food that tells a story \u2014 the rich spices of Zanzibar, the warmth of coastal hospitality, and the precision of international fine dining.',
  'about.p2':
    'Our chefs blend treasured Tanzanian recipes with global cuisine, sourcing fresh ingredients from local farmers and markets. Whether you host fifty guests or two thousand, we deliver the same promise: impeccable flavour, flawless service, and an event your guests will remember.',
  'about.vision': 'Our Mission',
  'about.visionText':
    'To make every Tanzanian celebration and corporate gathering unforgettable through exceptional food, professional service, and genuine hospitality.',
  'about.tag.corporate': 'Corporate Events',
  'about.tag.private': 'Private Celebrations',

  'services.eyebrow': 'Our Services',
  'services.title': 'Everything Your Event Needs',
  'services.subtitle': 'One partner for food, d\u00e9cor coordination, and service staff \u2014 so you can focus on your guests.',
  'services.corporate.title': 'Corporate Catering',
  'services.corporate.desc':
    'Conferences, board meetings, product launches and office events. Professional, punctual, and tailored to your brand.',
  'services.wedding.title': 'Weddings & Celebrations',
  'services.wedding.desc':
    'Weddings, engagements, birthdays and graduations. Elegant menus and full event-day service for your special day.',
  'services.buffet.title': 'Buffet Setup & Service',
  'services.buffet.desc':
    'Stylish buffet stations with full chafing setups, linen, and attentive serving staff.',
  'services.live.title': 'Live Cooking Stations',
  'services.live.desc':
    'Nyama choma grills, chapati and stir-fry stations \u2014 freshly prepared in front of your guests.',
  'services.delivery.title': 'Event Delivery',
  'services.delivery.desc':
    'On-time delivery of hot, beautifully packed food to offices and venues across the city.',
  'services.staffing.title': 'Service Staffing',
  'services.staffing.desc':
    'Trained waiters, bartenders and chefs in crisp professional attire, briefed to your standards.',
  'services.cta': 'Request This Service',

  'menu.eyebrow': 'Our Menu',
  'menu.title': 'Signature Dishes',
  'menu.subtitle': 'A curated selection from our full menu \u2014 Tanzanian classics alongside international favourites.',
  'menu.all': 'All',
  'menu.cat.appetizers': 'Appetizers',
  'menu.cat.mains': 'Main Course',
  'menu.cat.desserts': 'Desserts',
  'menu.cat.beverages': 'Beverages',
  'menu.popular': 'Popular',
  'menu.viewAll': 'View Full Menu',
  'menu.viewAllNote': 'Full menu shared with your quote \u2014 every menu is customized per event.',

  'why.eyebrow': 'Why Choose Us',
  'why.title': 'The Safari Flavors Difference',
  'why.quality.title': 'Fresh, Local Ingredients',
  'why.quality.desc': 'Produce sourced daily from Tanzanian farmers and trusted markets.',
  'why.staff.title': 'Professional Team',
  'why.staff.desc': 'Trained chefs and servers who bring polish and warmth to every event.',
  'why.ontime.title': 'Always on Time',
  'why.ontime.desc': 'Strict scheduling and on-site prep mean service starts when you need it.',
  'why.custom.title': 'Custom Menus',
  'why.custom.desc': 'Menus tailored to your culture, budget, and dietary needs.',

  'gallery.eyebrow': 'Our Work',
  'gallery.title': 'Recent Events',
  'gallery.subtitle': 'A glimpse of the events we have had the honour to serve.',
  'gallery.filter.all': 'All Events',
  'gallery.filter.corporate': 'Corporate',
  'gallery.filter.private': 'Private',

  'testimonials.eyebrow': 'Testimonials',
  'testimonials.title': 'What Our Clients Say',
  'testimonials.subtitle': 'Trusted by leading companies and families across Tanzania.',

  'pricing.eyebrow': 'Packages',
  'pricing.title': 'Transparent Packages',
  'pricing.subtitle': 'Per-guest pricing that scales with your event. Custom quotes available.',
  'pricing.popular': 'Most Popular',
  'pricing.perGuest': 'per guest',
  'pricing.select': 'Choose Package',
  'pricing.p1.name': 'Essential',
  'pricing.p1.desc': 'Perfect for office meetings and small gatherings.',
  'pricing.p1.f1': '2-course buffet menu',
  'pricing.p1.f2': 'Soft drinks & water',
  'pricing.p1.f3': 'Standard buffet setup',
  'pricing.p1.f4': 'Discreet clearing service',
  'pricing.p2.name': 'Premium',
  'pricing.p2.desc': 'Our best-selling package for most events.',
  'pricing.p2.f1': '3-course buffet menu',
  'pricing.p2.f2': 'Full drinks station',
  'pricing.p2.f3': 'Themed d\u00e9cor & linens',
  'pricing.p2.f4': '2 service staff per 25 guests',
  'pricing.p3.name': 'Signature',
  'pricing.p3.desc': 'Full luxury for weddings and gala events.',
  'pricing.p3.f1': 'Plated or live-station dining',
  'pricing.p3.f2': 'Premium beverage service',
  'pricing.p3.f3': 'Event styling & menu tasting',
  'pricing.p3.f4': 'Dedicated event manager',

  'contact.eyebrow': 'Get in Touch',
  'contact.title': 'Request a Quote',
  'contact.subtitle': 'Tell us about your event and we will respond within 24 hours.',
  'contact.form.name': 'Full Name',
  'contact.form.namePh': 'Amina Hassan',
  'contact.form.email': 'Email',
  'contact.form.emailPh': 'you@company.co.tz',
  'contact.form.phone': 'Phone / WhatsApp',
  'contact.form.phonePh': '+255 7XX XXX XXX',
  'contact.form.type': 'Event Type',
  'contact.form.typeCorporate': 'Corporate Event',
  'contact.form.typeWedding': 'Wedding',
  'contact.form.typeBirthday': 'Birthday',
  'contact.form.typeParty': 'Private Party',
  'contact.form.typeOther': 'Other',
  'contact.form.date': 'Event Date',
  'contact.form.guests': 'Number of Guests',
  'contact.form.requests': 'Special Requests',
  'contact.form.requestsPh': 'Venue, menu preferences, dietary needs, budget range...',
  'contact.form.submit': 'Send Request',
  'contact.form.sending': 'Sending...',
  'contact.form.success': 'Asante! Your request has been received. We will be in touch within 24 hours.',
  'contact.form.error': 'Something went wrong. Please try again or reach us on WhatsApp.',
  'contact.info.title': 'Contact Information',
  'contact.info.address': 'Plot 24, Mikocheni B, Dar es Salaam, Tanzania',
  'contact.info.hours': 'Mon \u2013 Sat: 8:00 AM \u2013 6:00 PM',
  'contact.map.title': 'Find Us in Dar es Salaam',

  'whatsapp.label': 'Chat on WhatsApp',

  'footer.about':
    'Premium catering for corporate and private events across Tanzania. Quality you can taste, service you can trust.',
  'footer.quick': 'Quick Links',
  'footer.contact': 'Contact',
  'footer.rights': 'All rights reserved.',
  'footer.follow': 'Follow Us',
};

const sw: Dict = {
  'nav.home': 'Nyumbani',
  'nav.about': 'Kuhusu Sisi',
  'nav.services': 'Huduma Zetu',
  'nav.menu': 'Menyu',
  'nav.gallery': 'Picha',
  'nav.pricing': 'Vifurushi',
  'nav.contact': 'Mawasiliano',
  'nav.book': 'Weka Nafasi',
  'nav.quote': 'Omba Bei',

  'hero.badge': 'Mshirika Bora wa Utunzaji wa Chakula Tanzania',
  'hero.title1': 'Chakula Bora kwa',
  'hero.title2': 'Kila Tukio',
  'hero.subtitle':
    'Kutoka mikutano ya makampini hadi harusi pwani, tunakuletea chakula bora na ushirikiano wa kitamaduni wa Kitanzania.',
  'hero.cta.book': 'Panga Tukio Lako',
  'hero.cta.menu': 'Tazama Menyu Yetu',
  'hero.stat1': 'Matukio Yaliyotunzwa',
  'hero.stat2': 'Miaka ya Uzoefu',
  'hero.stat3': 'Wateja Wenye Furaha',

  'about.eyebrow': 'Kuhusu Sisi',
  'about.title': 'Ladha ya Tanzania, Kwa Furaha na Shauku',
  'about.p1':
    'Ilianzishwa mjini Dar es Salaam, Safari Flavors Catering ilikua kutoka jikoni ya familia kuwa mojawapo ya makampuni ya kuaminika ya utunzaji chakula Tanzania. Tunaamini kila mkusanyiko unapaswa kupata chakula chenye hadithi \u2014 viungo tajiri vya Zanzibar, upendo wa miji ya pwani, na ubora wa kimataifa.',
  'about.p2':
    'Mapishi yetu yanachanganya mapishi ya kiasili ya Kitanzania na vyakula vya kimataifa, tukichagua mazao freshi kutoka kwa wakulima na masoko ya ndani. Ikiwa una mgeni mmoja au mia moja, tunaahidi jambo moja: ladha bora, huduma bora, na tukio lenye kumbukumbu.',
  'about.vision': 'Dhamira Yetu',
  'about.visionText':
    'Kufanya kila sherehe na mkusanyiko wa makampini Tanzania uwe wa kusahaulika kwa chakula bora, huduma ya kitaalamu, na ushirikiano wa kweli.',
  'about.tag.corporate': 'Matukio ya Makampini',
  'about.tag.private': 'Sherehe za Kibinafsi',

  'services.eyebrow': 'Huduma Zetu',
  'services.title': 'Kila Kitu Tukio Lako Linahitaji',
  'services.subtitle': 'Mshirika mmoja kwa chakula, mapambo, na wafanyakazi \u2014 ili wewe ujikite kwenye wageni wako.',
  'services.corporate.title': 'Utunzaji kwa Makampini',
  'services.corporate.desc':
    'Mikutano, mikutano ya bodi, uzinduzi wa bidhaa na matukio ya ofisi. Utaalamu, ukinachu na huduma inayolingana na chapa yako.',
  'services.wedding.title': 'Harusi na Sherehe',
  'services.wedding.desc':
    'Harusi, mapenzi ya kwanza, siku ya kuzaliwa na sherehe za kuhitimu. Menyu za kupendeza na huduma kamili kwa siku yako maalum.',
  'services.buffet.title': 'Maandalizi ya Buffet',
  'services.buffet.desc':
    'Vituo vya buffet kwa mtindo mzuri, vifaa kamili, na wafanyakazi wenye kutunza.',
  'services.live.title': 'Mapishi ya Moja kwa Moja',
  'services.live.desc':
    'Maandalizi ya nyama choma, chapati na vyakula vya kupikwa mbele ya wageni wako.',
  'services.delivery.title': 'Usafirishaji wa Tukio',
  'services.delivery.desc':
    'Usafirishaji wa kufika kwa wakati wa chakula hot na kilichopakiwa vizuri kwa ofisi na ukumbini.',
  'services.staffing.title': 'Wafanyakazi wa Huduma',
  'services.staffing.desc':
    'Wahudumu, wachemba na mapishi walioshauriwa na waliovalishwa vizuri, kwa viwango vyako.',
  'services.cta': 'Omba Huduma Hii',

  'menu.eyebrow': 'Menyu Yetu',
  'menu.title': 'Vyakula Maalum',
  'menu.subtitle': 'Uteuzi kutoka menyu yetu kamili \u2014 vyakula vya Kitanzania pamoja na vya kimataifa.',
  'menu.all': 'Vyote',
  'menu.cat.appetizers': 'Mapishi ya Kuanza',
  'menu.cat.mains': 'Mlo Mkuu',
  'menu.cat.desserts': 'P slips',
  'menu.cat.beverages': 'Vinywaji',
  'menu.popular': 'Maalum',
  'menu.viewAll': 'Tazama Menyu Kamili',
  'menu.viewAllNote': 'Menyu kamili hushirikishwa na bei yako \u2014 kila menyu inapangwa kwa tukio.',

  'why.eyebrow': 'Kwa Nini Utuchague',
  'why.title': 'Tofauti Yetu',
  'why.quality.title': 'Mazao Freshi ya Ndani',
  'why.quality.desc': 'Mazao tunayochagua kila siku kutoka kwa wakulima na masoko ya Tanzania.',
  'why.staff.title': 'Timu ya Kitaalamu',
  'why.staff.desc': 'Wapishi na wahudumu wenye utaalamu na upendo kwa kila tukio.',
  'why.ontime.title': 'Tunafika Kwa Wakati',
  'why.ontime.desc': 'Ratiba kali na maandalizi yenye kuhakikisha huduma inaanza kwa wakati.',
  'why.custom.title': 'Menyu Maalum',
  'why.custom.desc': 'Menyu zinazolingana na utamaduni wako, bajeti yako na mahitaji yako.',

  'gallery.eyebrow': 'Kazi Zetu',
  'gallery.title': 'Matukio ya Karibuni',
  'gallery.subtitle': 'Kilio cha matukio tuliyofanya kwa furaha na kusitiri.',
  'gallery.filter.all': 'Matukio Yote',
  'gallery.filter.corporate': 'Kampuni',
  'gallery.filter.private': 'Binafsi',

  'testimonials.eyebrow': 'Shuhuda',
  'testimonials.title': 'Wateja Wetu Wanasema',
  'testimonials.subtitle': 'Tunaaminika na makampini na familia nchini Tanzania.',

  'pricing.eyebrow': 'Vifurushi',
  'pricing.title': 'Vifurushi kwa Wazi',
  'pricing.subtitle': 'Bei kwa kila mgeni kulingana na tukio lako. Bei maalum zinapatikana.',
  'pricing.popular': 'Maalum',
  'pricing.perGuest': 'kwa kila mgeni',
  'pricing.select': 'Chagua Kifurushi',
  'pricing.p1.name': 'Msingi',
  'pricing.p1.desc': 'Nzuri kwa mikutano ya ofisi na mikusanyiko midogo.',
  'pricing.p1.f1': 'Menyu ya buffet ya kozi 2',
  'pricing.p1.f2': 'Vinywaji na maji',
  'pricing.p1.f3': 'Maandalizi ya buffet ya kawaida',
  'pricing.p1.f4': 'Kutunza na kusafisha',
  'pricing.p2.name': 'Kuu',
  'pricing.p2.desc': 'Kifurushi chetu kinachouzwa zaidi.',
  'pricing.p2.f1': 'Menyu ya buffet ya kozi 3',
  'pricing.p2.f2': 'Kituo kamili cha vinywaji',
  'pricing.p2.f3': 'Mapambo na vitambaa vya mtindo',
  'pricing.p2.f4': 'Wafanyakazi 2 kwa wageni 25',
  'pricing.p3.name': 'Saini',
  'pricing.p3.desc': 'Fahari kwa harusi na matukio ya gala.',
  'pricing.p3.f1': 'Vyakula vilivyopangwa au vituo vya mapishi',
  'pricing.p3.f2': 'Huduma ya vinywaji bora',
  'pricing.p3.f3': 'Upangaji wa tukio na kupima menyu',
  'pricing.p3.f4': 'Msimamizi maalum wa tukio',

  'contact.eyebrow': 'Wasiliana Nasi',
  'contact.title': 'Omba Bei',
  'contact.subtitle': 'Tuambie kuhusu tukio lako na tutajibu ndani ya saa 24.',
  'contact.form.name': 'Jina Kamili',
  'contact.form.namePh': 'Amina Hassan',
  'contact.form.email': 'Barua Pepe',
  'contact.form.emailPh': 'wewe@kampuni.co.tz',
  'contact.form.phone': 'Simu / WhatsApp',
  'contact.form.phonePh': '+255 7XX XXX XXX',
  'contact.form.type': 'Aina ya Tukio',
  'contact.form.typeCorporate': 'Tukio la Kampuni',
  'contact.form.typeWedding': 'Harusi',
  'contact.form.typeBirthday': 'Siku ya Kuzaliwa',
  'contact.form.typeParty': 'Sherehe ya Kibinafsi',
  'contact.form.typeOther': 'Nyingine',
  'contact.form.date': 'Tarehe ya Tukio',
  'contact.form.guests': 'Idadi ya Wageni',
  'contact.form.requests': 'Mahitaji Maalum',
  'contact.form.requestsPh': 'Ukumbi, mapendeleo ya menyu, mahitaji ya lishe, bajeti...',
  'contact.form.submit': 'Tuma Ombi',
  'contact.form.sending': 'Inatuma...',
  'contact.form.success': 'Asante! Ombi lako limewasili. Tutawasiliana nawe ndani ya saa 24.',
  'contact.form.error': 'Kuna hitilafu. Tafadhali jaribu tena au tuandikie WhatsApp.',
  'contact.info.title': 'Mawasiliano',
  'contact.info.address': 'Plot 24, Mikocheni B, Dar es Salaam, Tanzania',
  'contact.info.hours': 'Jumatatu \u2013 Jumamosi: 8:00 AM \u2013 6:00 PM',
  'contact.map.title': 'Tupate Dar es Salaam',

  'whatsapp.label': 'Piga Soga WhatsApp',

  'footer.about':
    'Utunzaji bora wa chakula kwa matukio ya makampini na binafsi Tanzania. Ubora unaoonekana, huduma inayotegemewa.',
  'footer.quick': 'Viungo Muhimu',
  'footer.contact': 'Mawasiliano',
  'footer.rights': 'Haki zote zimehifadhiwa.',
  'footer.follow': 'Tufuate',
};

const dictionaries: Record<Lang, Dict> = { en, sw };

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('lang');
    return saved === 'sw' || saved === 'en' ? saved : 'en';
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('lang', l);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string) => dictionaries[lang][key] ?? dictionaries.en[key] ?? key;

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
  );
}

export function useLanguage(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
