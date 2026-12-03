import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import SafeImage from '../components/SafeImage';
import './TravelGuide.css';
import {
  DESTINATION_IMAGES,
  SAFARI_HERO_SLIDES,
  SAFARI_PAGE_IMAGES,
} from '../data/destinationImages';
import { pexelsImage } from '../data/media';
import { getHeroSlidesToLoad, preloadImage } from '../utils/imageLoading';

// Cheetah photo used as the background of the "Best time to visit" section
const SEASONS_BACKGROUND_IMAGE = pexelsImage(34752092, 1920);

const HERO_SLIDE_INTERVAL_MS = 5500;

const HERO_STATS = [
  { value: 'Jun–Oct', label: 'Dry-season peak' },
  { value: 'Jan–Mar', label: 'Calving season' },
  { value: '1.5M+', label: 'Migrating wildebeest' },
  { value: 'UTC+3', label: 'Tanzania time' },
];

const GUIDE_SECTIONS = [
  { id: 'tg-facts', label: 'Quick facts' },
  { id: 'tg-seasons', label: 'Best time to go' },
  { id: 'tg-regions', label: 'Where to go' },
  { id: 'tg-length', label: 'How long' },
  { id: 'tg-steps', label: 'Planning' },
  { id: 'tg-packing', label: 'Packing' },
  { id: 'tg-faq', label: 'FAQs' },
];

const QUICK_FACTS = [
  {
    label: 'Best months',
    value: 'June – October',
    note: 'Dry season with the easiest game viewing.',
  },
  {
    label: 'Languages',
    value: 'Kiswahili & English',
    note: 'English is widely spoken across the tourism industry.',
  },
  {
    label: 'Currency',
    value: 'Tanzanian shilling (TZS)',
    note: 'US dollars are widely accepted at lodges and parks.',
  },
  {
    label: 'Time zone',
    value: 'UTC+3 (EAT)',
    note: 'No daylight saving, so sunrise and sunset stay steady.',
  },
  {
    label: 'Power',
    value: '230 V, Type D & G',
    note: 'Bring a universal adapter and a power bank for game drives.',
  },
  {
    label: 'Main airports',
    value: 'JRO · DAR · ZNZ',
    note: 'Kilimanjaro, Julius Nyerere (Dar es Salaam), and Zanzibar.',
  },
];

const SEASONS = [
  {
    id: 'dry',
    months: 'June – October',
    title: 'Dry season',
    tag: 'Peak game viewing',
    text: 'Animals gather around rivers and waterholes, skies are clear, and the Serengeti migration reaches the Mara River crossings. This is the busiest time, so book early.',
    best: ['Big cats and elephants', 'Migration river crossings (Jul–Oct)', 'Kilimanjaro and Meru climbs'],
  },
  {
    id: 'short-rains',
    months: 'November – December',
    title: 'Short rains',
    tag: 'Green and quiet',
    text: 'Brief showers refresh the landscape, migratory birds arrive, and the herds begin moving back toward the southern Serengeti.',
    best: ['Birdlife', 'Fewer vehicles', 'Lush photography'],
  },
  {
    id: 'calving',
    months: 'January – March',
    title: 'Calving season',
    tag: 'Predator action',
    text: 'Wildebeest calve on the southern plains around Ndutu, drawing lions, cheetahs, and hyenas. Days are mostly dry and warm, with good conditions for climbing too.',
    best: ['Calving on the Ndutu plains', 'Cheetah and lion hunts', 'Kilimanjaro summit attempts'],
  },
  {
    id: 'long-rains',
    months: 'April – May',
    title: 'Long rains',
    tag: 'Low season',
    text: 'The wettest weeks bring lush scenery and the lowest rates, although some camps close and roads can be slow. A good fit for flexible, budget-minded travellers.',
    best: ['Lower rates', 'Almost empty parks', 'Green scenery'],
  },
];

const CALENDAR = [
  { month: 'Jan', level: 'good' },
  { month: 'Feb', level: 'good' },
  { month: 'Mar', level: 'green' },
  { month: 'Apr', level: 'wet' },
  { month: 'May', level: 'wet' },
  { month: 'Jun', level: 'peak' },
  { month: 'Jul', level: 'peak' },
  { month: 'Aug', level: 'peak' },
  { month: 'Sep', level: 'peak' },
  { month: 'Oct', level: 'peak' },
  { month: 'Nov', level: 'green' },
  { month: 'Dec', level: 'good' },
];

const CALENDAR_LEGEND = [
  { level: 'peak', label: 'Peak season' },
  { level: 'good', label: 'Great' },
  { level: 'green', label: 'Green season' },
  { level: 'wet', label: 'Wettest' },
];

const REGIONS = [
  {
    title: 'Serengeti National Park',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.serengeti,
    text: 'Endless plains, big cat country, and the Great Migration. The herds are always somewhere in the ecosystem, so timing decides where you stay.',
    time: 'Year-round · migration moves with the seasons',
    href: '#serengeti',
  },
  {
    title: 'Ngorongoro Crater',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.ngorongoro,
    text: 'A volcanic caldera packed with wildlife, and one of the few places in Tanzania where black rhino are regularly seen.',
    time: 'Year-round · quieter in the early morning',
    href: '#ngorongoro',
  },
  {
    title: 'Tarangire National Park',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.tarangire,
    text: 'Huge elephant herds and ancient baobab trees, with the best wildlife concentrations along the river in the dry season.',
    time: 'Best June – October',
    href: '#tarangire',
  },
  {
    title: 'Ruaha National Park',
    tag: 'Southern Circuit',
    image: DESTINATION_IMAGES.ruaha,
    text: 'Rugged, remote country with large lion prides, roan and sable antelope, and very few other vehicles.',
    time: 'Best June – October',
    href: '#ruaha',
  },
  {
    title: 'Nyerere National Park',
    tag: 'Southern Circuit',
    image: DESTINATION_IMAGES.nyerere,
    text: 'Boat safaris on the Rufiji River and walking safaris through a vast, quiet wilderness.',
    time: 'Best June – October',
    href: '#nyerere',
  },
  {
    title: 'Zanzibar',
    tag: 'Beach finish',
    image: DESTINATION_IMAGES.zanzibar,
    text: 'Stone Town heritage, spice farms, and white beaches: the classic way to rest after a safari or a climb.',
    time: 'Best June – October and January – February',
    href: '#zanzibar',
  },
];

const TRIP_LENGTHS = [
  {
    days: '3–4 days',
    title: 'Quick escape',
    route: 'Tarangire and Ngorongoro Crater, or Lake Manyara',
    text: 'A first taste of Tanzania when time is short. Expect early starts and a lot of driving each day.',
  },
  {
    days: '5–7 days',
    title: 'Classic safari',
    route: 'Tarangire, Ngorongoro, and the Serengeti',
    text: 'The best balance of wildlife and travel time, and the itinerary most first-time visitors choose.',
    popular: true,
  },
  {
    days: '8–10 days',
    title: 'Deep safari',
    route: 'Northern Circuit plus extra Serengeti nights, or a Southern Circuit loop',
    text: 'More time in each park means slower mornings, longer game drives, and a better chance at rare sightings.',
  },
  {
    days: '10–14 days',
    title: 'Safari and extension',
    route: 'Safari with Kilimanjaro, Meru, or Zanzibar',
    text: 'Combine wildlife with a summit climb or a beach finish. We arrange the transfers and internal flights.',
  },
];

const PLANNING_STEPS = [
  {
    when: '9–12 months out',
    title: 'Choose your dates and style',
    text: 'Decide on season, budget, and the parks you want to see. Lodges fill early for the migration months.',
  },
  {
    when: '6–9 months out',
    title: 'Confirm your itinerary',
    text: 'We build a tailor-made route, hold your lodges and camps, and confirm your private guide and vehicle.',
  },
  {
    when: '3 months out',
    title: 'Visas, health, and flights',
    text: 'Check visa rules, speak to a travel clinic about vaccinations and malaria prevention, and book flights into Kilimanjaro or Dar es Salaam.',
  },
  {
    when: '1 month out',
    title: 'Pack and prepare',
    text: 'Finalise travel insurance, pack light layers, and send us your arrival details so we can meet you at the airport.',
  },
];

const PACKING_LISTS = [
  {
    title: 'Clothing',
    items: [
      'Neutral layers in khaki, olive, or tan',
      'Light fleece or jacket for cold dawn drives',
      'Wide-brim hat and sunglasses',
      'Comfortable closed shoes',
      'Swimwear for lodge pools and Zanzibar',
    ],
  },
  {
    title: 'Gear',
    items: [
      'Binoculars for each traveller',
      'Camera with a zoom lens and spare batteries',
      'Soft-sided duffel bag for light-aircraft baggage limits',
      'Reusable water bottle',
      'Universal power adapter (Type D and G)',
    ],
  },
  {
    title: 'Documents and health',
    items: [
      'Passport valid for at least six months',
      'Visa or e-visa confirmation',
      'Travel insurance with emergency evacuation',
      'Vaccination records, if required',
      'Insect repellent, sunscreen, and personal medication',
    ],
  },
];

const SAFARI_TIPS = [
  {
    title: 'Stay in the vehicle',
    text: 'Animals treat the vehicle as one large shape. Step out only where your guide says it is safe.',
  },
  {
    title: 'Keep your voice low',
    text: 'Quiet watching brings you closer to the wildlife and gives other guests space to enjoy the sighting.',
  },
  {
    title: 'Dress for dust and cold',
    text: 'Dawn drives can be chilly even in the dry season, and dust is common. Pack layers and a light scarf.',
  },
  {
    title: 'Health and malaria',
    text: 'Malaria is present in most safari areas. Talk to a travel clinic about prevention well before you travel.',
  },
  {
    title: 'Tipping',
    text: 'Tipping guides, cooks, and camp staff is customary. Ask us for current suggested amounts before you go.',
  },
  {
    title: 'Respect communities',
    text: 'Ask before photographing people, and buy crafts directly from local artisans where you can.',
  },
];

const FAQS = [
  {
    question: 'When is the best time for a Tanzania safari?',
    answer:
      'June to October is the dry season and the easiest time for game viewing. But every season has strengths: January to March brings calving and predator action, and the green months offer birdlife, lower rates, and quieter parks.',
  },
  {
    question: 'Do I need a visa for Tanzania?',
    answer:
      'Most travellers need a visa, and many can apply online before arrival. Entry rules change, so always confirm the current requirements on the official immigration website. We can share a checklist when you book.',
  },
  {
    question: 'Is Tanzania safe for tourists?',
    answer:
      'Tanzania is one of Africa\'s most popular safari destinations. Use normal city precautions, travel with licensed guides, and follow park rules. Your Mori Tours guide briefs you on safety at every stage of the trip.',
  },
  {
    question: 'How much does a safari cost?',
    answer:
      'Cost depends on lodge level, season, group size, and trip length. We tailor every quote, so share your dates and budget and we will suggest options that fit.',
  },
  {
    question: 'Can I combine a safari with Kilimanjaro or Zanzibar?',
    answer:
      'Yes. Many guests climb first, recover on safari, and finish on the beach. We arrange the transfers and flights between each part of the journey.',
  },
  {
    question: 'Is a safari suitable for children?',
    answer:
      'Many families visit Tanzania. Some lodges and camps set minimum ages for game drives or walking safaris, so tell us the children\'s ages when you enquire and we will choose suitable places.',
  },
];

const KEEP_READING = [
  {
    title: 'Best Places to Visit',
    text: 'Our shortlist of the parks and islands that belong on every Tanzania itinerary.',
    image: DESTINATION_IMAGES.serengeti,
    href: '#best-places-to-visit',
  },
  {
    title: 'Wildlife Experience',
    text: 'What to expect on game drives, from the Big Five to the Great Migration.',
    image: DESTINATION_IMAGES.tarangire,
    href: '#wildlife-experience',
  },
  {
    title: 'Cultural Tourism',
    text: 'Meet local communities and experience Tanzania\'s living traditions.',
    image: SAFARI_PAGE_IMAGES.cultural,
    href: '#cultural-tourism',
  },
];

const HERO_HEADLINES = [
  {
    line: 'Everything you need to plan your',
    accent: 'Tanzania safari.',
    lead: 'From the best months to visit and the parks worth your time, to what to pack and how to prepare, this guide from the Mori Tours team takes you from first idea to the first game drive.',
  },
  {
    line: 'Choose the best Months for a',
    accent: 'Tanzania safari.',
    lead: 'June to October is prime game viewing, January to March brings the calving season, and the green months offer quieter parks. Match the season to what you most want to see.',
  },
  {
    line: 'Follow Great Migration across ',
    accent: 'Serengeti plains.',
    lead: 'More than a million wildebeest circle the Serengeti all year. Your dates decide whether you meet them on the southern plains or at the northern river crossings.',
  },
  {
    line: 'See the Big Five inside',
    accent: 'Ngorongoro Crater.',
    lead: 'A volcanic caldera holds Lions, Elephants, Buffalo, Leopard, and one of the best chances to see black Rhino. An early descent means fewer vehicles on the crater floor.',
  },
  {
    line: 'Walk among Elephant herds in',
    accent: 'Tarangire country.',
    lead: 'Tarangire gathers huge elephant families around the river in the dry season, with ancient baobabs across the park. It pairs easily with Ngorongoro and the Serengeti.',
  },
  {
    line: 'Find quieter trails on the',
    accent: 'Southern Circuit.',
    lead: 'Ruaha, Nyerere, and Mikumi offer big wildlife with far fewer vehicles. Boat safaris, walking trails, and remote camps suit travellers who want space.',
  },
  {
    line: 'Stand on the roof of Africa at',
    accent: 'Mount Kilimanjaro.',
    lead: 'Choose Machame, Lemosho, Marangu, Rongai, or the Northern Circuit. We match the route and the number of days to your fitness, then add a safari before or after the climb.',
  },
  {
    line: 'Finish the journey on the shores of',
    accent: 'Zanzibar.',
    lead: 'Stone Town, spice farms, and warm beaches are the classic rest after a safari or a summit. We arrange the flight and the days between the wild and the coast.',
  },
  {
    line: 'Know what to pack before your',
    accent: 'First game drive.',
    lead: 'Neutral layers, binoculars, a soft bag, and malaria advice matter more than a big wardrobe. This guide lists what to bring and what to leave at home.',
  },
  {
    line: 'Shape this guide into your own',
    accent: 'Private itinerary.',
    lead: 'Tell us your dates, group size, and the parks you care about. Mori Tours turns this guide into a private route with lodges, a guide, and a vehicle that fit you.',
  },
];

const HERO_HEADLINE_INTERVAL_MS = 5200;

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function DropLetters({ text, className = '', start = 0 }) {
  return (
    <span className={`tg-hero__drop-line ${className}`.trim()} aria-hidden="true">
      {text.split('').map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="tg-hero__letter"
          style={{ '--letter-index': start + index }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

function TravelGuide() {
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [heroHeadlineIndex, setHeroHeadlineIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlideIndex((current) => (current + 1) % SAFARI_HERO_SLIDES.length);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const nextIndex = (heroSlideIndex + 1) % SAFARI_HERO_SLIDES.length;
    preloadImage(SAFARI_HERO_SLIDES[nextIndex]?.src);
  }, [heroSlideIndex]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroHeadlineIndex((current) => (current + 1) % HERO_HEADLINES.length);
    }, HERO_HEADLINE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const headline = HERO_HEADLINES[heroHeadlineIndex];

  const heroSlidesToLoad = getHeroSlidesToLoad(heroSlideIndex, SAFARI_HERO_SLIDES.length);

  return (
    <main className="travel-guide-page">
      {/* Hero */}
      <section className="tg-hero" aria-labelledby="tg-hero-heading">
        <div className="tg-hero__media" aria-hidden="true">
          {SAFARI_HERO_SLIDES.map((slide, index) => {
            if (!heroSlidesToLoad.has(index)) return null;

            const isActive = index === heroSlideIndex;
            return (
              <SafeImage
                key={slide.src}
                className={`tg-hero__image${isActive ? ' tg-hero__image--active' : ''}`}
                src={slide.src}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={isActive ? 'high' : 'auto'}
                decoding={isActive ? 'sync' : 'async'}
              />
            );
          })}
          <div className="tg-hero__overlay" />
        </div>

        <div className="page-container tg-hero__container">
          <div className="tg-hero__content">
            <p className="tg-hero__eyebrow">Tanzania safari travel guide</p>
            <h1 id="tg-hero-heading">
              <span className="tg-hero__sr">
                {headline.line} {headline.accent}
              </span>
              <DropLetters key={`${heroHeadlineIndex}-line`} text={headline.line} />
              <DropLetters
                key={`${heroHeadlineIndex}-accent`}
                text={headline.accent}
                className="tg-hero__accent"
                start={headline.line.length}
              />
            </h1>
            <p className="tg-hero__lead" key={heroHeadlineIndex}>
              {headline.lead}
            </p>
            <div className="tg-hero__actions">
              <button
                type="button"
                className="tg-btn tg-btn--primary"
                onClick={() => scrollToSection('tg-facts')}
              >
                Start reading
              </button>
              <a className="tg-btn tg-btn--outline" href="#contact">
                Talk to a safari planner
              </a>
            </div>
          </div>
        </div>

        <div className="tg-hero__stats">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="tg-hero__stat">
              <span className="tg-hero__stat-value">{stat.value}</span>
              <span className="tg-hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* In-page navigation */}
      <nav className="tg-jump" aria-label="Guide sections">
        <div className="page-container tg-jump__inner">
          <span className="tg-jump__label">In this guide</span>
          <ul className="tg-jump__list">
            {GUIDE_SECTIONS.map((section) => (
              <li key={section.id}>
                <button type="button" onClick={() => scrollToSection(section.id)}>
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Quick facts */}
      <section id="tg-facts" className="tg-section tg-facts" aria-labelledby="tg-facts-heading">
        <div className="page-container">
          <Reveal className="tg-section__header">
            <p className="tg-section__eyebrow">Tanzania at a glance</p>
            <h2 id="tg-facts-heading">The essentials before you go</h2>
            <p className="tg-section__intro">
              A quick reference for the practical details every first-time visitor asks about.
            </p>
          </Reveal>
          <ul className="tg-facts__grid">
            {QUICK_FACTS.map((fact, index) => (
              <Reveal key={fact.label} as="li" className="tg-fact" delay={index * 60}>
                <span className="tg-fact__label">{fact.label}</span>
                <strong className="tg-fact__value">{fact.value}</strong>
                <span className="tg-fact__note">{fact.note}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Best time to visit */}
      <section
        id="tg-seasons"
        className="tg-section tg-seasons"
        style={{ '--tg-seasons-bg': `url("${SEASONS_BACKGROUND_IMAGE}")` }}
        aria-labelledby="tg-seasons-heading"
      >
        <div className="page-container">
          <Reveal className="tg-section__header tg-section__header--light tg-section__header--wide">
            <p className="tg-section__eyebrow tg-section__eyebrow--light">Best time to visit</p>
            <h2 id="tg-seasons-heading" className="tg-section__title--nowrap">
              There is a good safari in every Season
            </h2>
            <p className="tg-section__intro tg-section__intro--light tg-section__intro--nowrap">
              Tanzania has two rainy seasons and two dry ones. Pick the season that matches what you most want to see.
            </p>
          </Reveal>

          <Reveal className="tg-calendar" role="group" aria-label="Season calendar">
            <ol className="tg-calendar__months">
              {CALENDAR.map((item) => (
                <li
                  key={item.month}
                  className={`tg-calendar__month tg-calendar__month--${item.level}`}
                >
                  {item.month}
                </li>
              ))}
            </ol>
            <ul className="tg-calendar__legend">
              {CALENDAR_LEGEND.map((item) => (
                <li key={item.level}>
                  <span
                    className={`tg-calendar__swatch tg-calendar__swatch--${item.level}`}
                    aria-hidden="true"
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="tg-seasons__grid">
            {SEASONS.map((season, index) => (
              <Reveal
                key={season.id}
                as="li"
                className="tg-season"
                delay={index * 80}
                variant="scale"
              >
                <span className="tg-season__tag">{season.tag}</span>
                <h3>{season.title}</h3>
                <p className="tg-season__months">{season.months}</p>
                <p className="tg-season__text">{season.text}</p>
                <ul className="tg-season__best">
                  {season.best.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Where to go */}
      <section
        id="tg-regions"
        className="tg-section tg-regions"
        aria-labelledby="tg-regions-heading"
      >
        <div className="page-container">
          <Reveal className="tg-section__header tg-section__header--wide">
            <p className="tg-section__eyebrow">Where to go</p>
            <h2 id="tg-regions-heading">Choose your parks and regions</h2>
            <p className="tg-section__intro tg-section__intro--nowrap">
              The Northern Circuit is the classic first safari. The Southern Circuit is wilder and quieter. Zanzibar finishes the trip on the coast.
            </p>
          </Reveal>
          <ul className="tg-regions__grid">
            {REGIONS.map((region, index) => (
              <Reveal
                key={region.title}
                as="li"
                className="tg-region"
                delay={(index % 3) * 80}
              >
                <div className="tg-region__image">
                  <SafeImage src={region.image} alt={region.title} />
                  <span className="tg-region__tag">{region.tag}</span>
                </div>
                <div className="tg-region__body">
                  <h3>{region.title}</h3>
                  <p>{region.text}</p>
                  <p className="tg-region__time">{region.time}</p>
                  <a className="tg-region__link" href={region.href}>
                    Explore {region.title.split(' ')[0]} &rarr;
                  </a>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How long */}
      <section
        id="tg-length"
        className="tg-section tg-length"
        aria-labelledby="tg-length-heading"
      >
        <div className="page-container">
          <Reveal className="tg-section__header tg-section__header--wide">
            <p className="tg-section__eyebrow">How long to stay</p>
            <h2 id="tg-length-heading" className="tg-section__title--nowrap">
              Match your trip length to your goals
            </h2>
            <p className="tg-section__intro tg-section__intro--nowrap">
              Distances in Tanzania are long, so a little extra time makes a big difference to how relaxed the trip feels.
            </p>
          </Reveal>
          <ul className="tg-length__grid">
            {TRIP_LENGTHS.map((trip, index) => (
              <Reveal
                key={trip.days}
                as="li"
                className={`tg-trip${trip.popular ? ' tg-trip--popular' : ''}`}
                delay={index * 70}
              >
                {trip.popular && <span className="tg-trip__badge">Most popular</span>}
                <span className="tg-trip__days">{trip.days}</span>
                <h3>{trip.title}</h3>
                <p className="tg-trip__route">{trip.route}</p>
                <p className="tg-trip__text">{trip.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Planning timeline */}
      <section id="tg-steps" className="tg-section tg-steps" aria-labelledby="tg-steps-heading">
        <div className="page-container">
          <div className="tg-steps__inner">
            <Reveal className="tg-steps__copy">
              <p className="tg-section__eyebrow">Planning timeline</p>
              <h2 id="tg-steps-heading">When to do what</h2>
              <p className="tg-section__intro">
                Booking in the right order keeps your first-choice lodges available and your
                preparation stress-free.
              </p>
              <Reveal className="tg-steps__image-wrap" variant="soft" delay={120}>
                <SafeImage
                  className="tg-steps__image"
                  src={SAFARI_PAGE_IMAGES.gameDrive}
                  alt="Safari vehicle on a game drive in Tanzania"
                />
              </Reveal>
            </Reveal>
            <ol className="tg-steps__list">
              {PLANNING_STEPS.map((step, index) => (
                <Reveal
                  key={step.title}
                  as="li"
                  className="tg-step"
                  delay={index * 80}
                  variant="right"
                >
                  <span className="tg-step__number">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <span className="tg-step__when">{step.when}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Packing */}
      <section
        id="tg-packing"
        className="tg-section tg-packing"
        aria-labelledby="tg-packing-heading"
      >
        <div className="page-container">
          <Reveal className="tg-section__header tg-section__header--light">
            <p className="tg-section__eyebrow tg-section__eyebrow--light">Packing checklist</p>
            <h2 id="tg-packing-heading">Pack light, pack smart</h2>
            <p className="tg-section__intro tg-section__intro--light">
              Light aircraft often limit you to a soft bag of around 15 kg, so bring versatile
              layers rather than a big wardrobe. Avoid black and dark blue, which can attract
              tsetse flies.
            </p>
          </Reveal>
          <div className="tg-packing__grid">
            {PACKING_LISTS.map((group, index) => (
              <Reveal
                key={group.title}
                className="tg-pack"
                delay={index * 90}
                variant="scale"
              >
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="tg-section tg-tips" aria-labelledby="tg-tips-heading">
        <div className="page-container">
          <Reveal className="tg-section__header">
            <p className="tg-section__eyebrow">Know before you go</p>
            <h2 id="tg-tips-heading">Safari tips from our guides</h2>
          </Reveal>
          <ul className="tg-tips__grid">
            {SAFARI_TIPS.map((tip, index) => (
              <Reveal key={tip.title} as="li" className="tg-tip" delay={(index % 3) * 70}>
                <span className="tg-tip__icon" aria-hidden="true" />
                <h3>{tip.title}</h3>
                <p>{tip.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="tg-faq" className="tg-section tg-faq" aria-labelledby="tg-faq-heading">
        <div className="page-container tg-faq__inner">
          <Reveal className="tg-section__header">
            <p className="tg-section__eyebrow">FAQs</p>
            <h2 id="tg-faq-heading">Questions travellers often ask</h2>
            <p className="tg-section__intro">
              Can&apos;t find your answer? Message us and a Mori Tours planner will reply with
              advice for your dates.
            </p>
          </Reveal>
          <div className="tg-faq__list">
            {FAQS.map((item, index) => (
              <Reveal
                key={item.question}
                as="details"
                className="tg-faq__item"
                delay={index * 50}
              >
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Keep reading */}
      <section className="tg-section tg-more" aria-labelledby="tg-more-heading">
        <div className="page-container">
          <Reveal className="tg-section__header">
            <p className="tg-section__eyebrow">Keep reading</p>
            <h2 id="tg-more-heading">More from the Mori Tours blog</h2>
          </Reveal>
          <ul className="tg-more__grid">
            {KEEP_READING.map((post, index) => (
              <Reveal key={post.title} as="li" className="tg-post" delay={index * 80}>
                <a href={post.href}>
                  <span className="tg-post__image">
                    <SafeImage src={post.image} alt="" />
                  </span>
                  <span className="tg-post__body">
                    <span className="tg-post__title">{post.title}</span>
                    <span className="tg-post__text">{post.text}</span>
                    <span className="tg-post__cta">Read more &rarr;</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="tg-cta" aria-labelledby="tg-cta-heading">
        <div className="page-container">
          <Reveal className="tg-cta__inner">
            <p className="tg-cta__eyebrow">Ready when you are</p>
            <h2 id="tg-cta-heading">Let&apos;s plan your Tanzania safari together</h2>
            <p>
              Tell us your dates, interests, and group size. We will shape a private itinerary
              around the season and the parks you want to see.
            </p>
            <div className="tg-cta__actions">
              <a className="tg-btn tg-btn--primary tg-btn--lg" href="#contact">
                Plan my safari
              </a>
              <a className="tg-btn tg-btn--outline tg-btn--lg" href="#packages">
                View packages
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default TravelGuide;
