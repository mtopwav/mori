import { useEffect, useState } from 'react';
import Reveal from '../components/Reveal';
import SafeImage from '../components/SafeImage';
import './BestPlaceToVisit.css';
import { DESTINATION_IMAGES, SAFARI_PAGE_IMAGES } from '../data/destinationImages';
import { getHeroSlidesToLoad, preloadImage } from '../utils/imageLoading';

const HERO_SLIDE_INTERVAL_MS = 5500;

const HERO_SLIDES = [
  { src: DESTINATION_IMAGES.serengeti, position: 'center 40%' },
  { src: DESTINATION_IMAGES.ngorongoro, position: 'center 35%' },
  { src: DESTINATION_IMAGES.zanzibar, position: 'center 50%' },
  { src: DESTINATION_IMAGES.kilimanjaro, position: 'center 35%' },
  { src: DESTINATION_IMAGES.ruaha, position: 'center 40%' },
  { src: DESTINATION_IMAGES.tarangire, position: 'center 40%' },
];

const HERO_STATS = [
  { value: '10', label: 'Must-see places' },
  { value: '2', label: 'Safari circuits' },
  { value: '5,895 m', label: 'Kilimanjaro summit' },
  { value: '1', label: 'Coast to finish on' },
];

const GUIDE_SECTIONS = [
  { id: 'bp-best-for', label: 'Best for you' },
  { id: 'bp-top', label: 'Top 10' },
  { id: 'bp-regions', label: 'Regions' },
  { id: 'bp-routes', label: 'Sample routes' },
  { id: 'bp-faq', label: 'FAQs' },
];

const BEST_FOR = [
  {
    title: 'Your first safari',
    text: 'The classic, reliable combination for a first trip.',
    places: [
      { label: 'Serengeti', href: '#serengeti' },
      { label: 'Ngorongoro', href: '#ngorongoro' },
    ],
  },
  {
    title: 'Big cats',
    text: 'Lions, leopards, and cheetahs in open country.',
    places: [
      { label: 'Serengeti', href: '#serengeti' },
      { label: 'Ruaha', href: '#ruaha' },
    ],
  },
  {
    title: 'Elephants',
    text: 'Large herds gather along the river in the dry season.',
    places: [
      { label: 'Tarangire', href: '#tarangire' },
      { label: 'Ruaha', href: '#ruaha' },
    ],
  },
  {
    title: 'Birds and lakes',
    text: 'Water, forest, and flamingos in a compact park.',
    places: [
      { label: 'Lake Manyara', href: '#manyara' },
      { label: 'Arusha NP', href: '#arusha-park' },
    ],
  },
  {
    title: 'Hiking and summits',
    text: 'From a four-day warm-up to Africa\'s highest peak.',
    places: [
      { label: 'Kilimanjaro', href: '#kilimanjaro' },
      { label: 'Mount Meru', href: '#meru' },
    ],
  },
  {
    title: 'Beaches and culture',
    text: 'Stone Town, spice farms, and warm Indian Ocean water.',
    places: [{ label: 'Zanzibar', href: '#zanzibar' }],
  },
  {
    title: 'Quiet and remote',
    text: 'Fewer vehicles, wide horizons, and walking safaris.',
    places: [
      { label: 'Ruaha', href: '#ruaha' },
      { label: 'Nyerere', href: '#nyerere' },
    ],
  },
  {
    title: 'A short trip',
    text: 'Easy distances when you only have a few days.',
    places: [
      { label: 'Tarangire', href: '#tarangire' },
      { label: 'Manyara', href: '#manyara' },
    ],
  },
];

const TOP_PLACES = [
  {
    rank: 1,
    title: 'Serengeti National Park',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.serengeti,
    text: 'Endless plains, big cat country, and the Great Migration. The herds are always somewhere in the ecosystem, so your dates decide where you stay.',
    bestTime: 'Year-round. River crossings Jul–Oct, calving Jan–Mar',
    stay: '2–4 nights',
    highlights: ['Great Migration', 'Lions and cheetahs', 'Sunrise balloon flights'],
    href: '#serengeti',
  },
  {
    rank: 2,
    title: 'Ngorongoro Crater',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.ngorongoro,
    text: 'A volcanic caldera about 600 m deep, with dense wildlife on the crater floor and one of the few reliable places to see black rhino.',
    bestTime: 'Year-round. Start early to beat the vehicles',
    stay: '1 night on the rim',
    highlights: ['Black rhino', 'Lion prides', 'Rim-top lodges'],
    href: '#ngorongoro',
  },
  {
    rank: 3,
    title: 'Tarangire National Park',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.tarangire,
    text: 'Huge elephant herds and ancient baobab trees, with the best wildlife concentrations along the river in the dry season.',
    bestTime: 'Best Jun–Oct',
    stay: '1–2 nights',
    highlights: ['Elephant families', 'Baobab landscapes', 'Dry-season concentrations'],
    href: '#tarangire',
  },
  {
    rank: 4,
    title: 'Mount Kilimanjaro',
    tag: 'Trekking',
    image: DESTINATION_IMAGES.kilimanjaro,
    text: 'Africa\'s highest peak at 5,895 m. Climb through rainforest, moorland, and alpine desert with a private mountain crew.',
    bestTime: 'Jan–Mar and Jun–Oct',
    stay: '6–9 days',
    highlights: ['Machame and Lemosho routes', 'Summit at sunrise', 'Safari combination'],
    href: '#kilimanjaro',
  },
  {
    rank: 5,
    title: 'Zanzibar',
    tag: 'Beach and culture',
    image: DESTINATION_IMAGES.zanzibar,
    text: 'Stone Town heritage, spice farms, dhow sailing, and white beaches: the classic way to rest after a safari or a climb.',
    bestTime: 'Jun–Oct and Dec–Feb',
    stay: '3–5 nights',
    highlights: ['Stone Town walking tour', 'Spice farm visit', 'Dhow sunset sail'],
    href: '#zanzibar',
  },
  {
    rank: 6,
    title: 'Ruaha National Park',
    tag: 'Southern Circuit',
    image: DESTINATION_IMAGES.ruaha,
    text: 'Rugged, remote country with large lion prides and very few other vehicles. A strong choice for a second visit to Tanzania.',
    bestTime: 'Best Jun–Oct',
    stay: '3–4 nights',
    highlights: ['Big lion prides', 'Great Ruaha River', 'Few other vehicles'],
    href: '#ruaha',
  },
  {
    rank: 7,
    title: 'Nyerere National Park',
    tag: 'Southern Circuit',
    image: DESTINATION_IMAGES.nyerere,
    text: 'Boat safaris on the Rufiji River and walking safaris through a vast, quiet wilderness in the south of the country.',
    bestTime: 'Best Jun–Oct',
    stay: '2–3 nights',
    highlights: ['River boat safaris', 'Walking safaris', 'Hippos and crocodiles'],
    href: '#nyerere',
  },
  {
    rank: 8,
    title: 'Lake Manyara',
    tag: 'Northern Circuit',
    image: DESTINATION_IMAGES.manyara,
    text: 'A compact park of groundwater forest, lake shore, and Rift Valley escarpment, known for birdlife and tree-climbing lions.',
    bestTime: 'Year-round. Flamingo numbers vary',
    stay: '1 night or a day trip',
    highlights: ['Birdlife', 'Tree-climbing lions', 'Rift Valley views'],
    href: '#manyara',
  },
  {
    rank: 9,
    title: 'Arusha National Park',
    tag: 'Day trip',
    image: DESTINATION_IMAGES['arusha-park'],
    text: 'Forest, crater lakes, and Mount Meru views just outside Arusha. Perfect for walking safaris and the first or last day of a trip.',
    bestTime: 'Year-round',
    stay: 'Half or full day',
    highlights: ['Walking safaris', 'Colobus monkeys', 'Momella Lakes'],
    href: '#arusha-park',
  },
  {
    rank: 10,
    title: 'Mount Meru',
    tag: 'Trekking',
    image: DESTINATION_IMAGES.meru,
    text: 'Tanzania\'s premier warm-up climb, reaching Socialist Peak at 4,566 m through forest, moorland, and the crater rim.',
    bestTime: 'Jan–Mar and Jun–Oct',
    stay: '3–4 days',
    highlights: ['Momella route', 'Crater rim traverse', 'Kilimanjaro views'],
    href: '#meru',
  },
];

const REGIONS = [
  {
    title: 'Northern Circuit',
    tag: 'The classic first safari',
    image: SAFARI_PAGE_IMAGES.northern,
    text: 'Home to the Serengeti, Ngorongoro Crater, Tarangire, and Lake Manyara, all linked by good roads from Arusha.',
    facts: [
      { label: 'Crowds', value: 'Busiest, especially Jun–Oct' },
      { label: 'Best for', value: 'First safaris and the migration' },
      { label: 'Time needed', value: '5–8 days' },
    ],
    places: [
      { label: 'Serengeti', href: '#serengeti' },
      { label: 'Ngorongoro', href: '#ngorongoro' },
      { label: 'Tarangire', href: '#tarangire' },
      { label: 'Manyara', href: '#manyara' },
    ],
  },
  {
    title: 'Southern Circuit',
    tag: 'Wild and uncrowded',
    image: SAFARI_PAGE_IMAGES.southern,
    text: 'Ruaha, Nyerere, and Mikumi offer big wildlife with far fewer vehicles, plus boat and walking safaris.',
    facts: [
      { label: 'Crowds', value: 'Quiet all year' },
      { label: 'Best for', value: 'Second visits and remote camps' },
      { label: 'Time needed', value: '5–7 days' },
    ],
    places: [
      { label: 'Ruaha', href: '#ruaha' },
      { label: 'Nyerere', href: '#nyerere' },
      { label: 'Mikumi', href: '#mikumi' },
    ],
  },
  {
    title: 'Coast and mountains',
    tag: 'Beyond the safari',
    image: DESTINATION_IMAGES.zanzibar,
    text: 'Add a summit on Kilimanjaro or Meru, or finish on the sand in Zanzibar, to round out a longer journey.',
    facts: [
      { label: 'Crowds', value: 'Varies by route and resort' },
      { label: 'Best for', value: 'Active travellers and honeymooners' },
      { label: 'Time needed', value: '3–9 days' },
    ],
    places: [
      { label: 'Kilimanjaro', href: '#kilimanjaro' },
      { label: 'Meru', href: '#meru' },
      { label: 'Zanzibar', href: '#zanzibar' },
    ],
  },
];

const SAMPLE_ROUTES = [
  {
    days: '7 days',
    title: 'Classic Northern Circuit',
    stops: ['Arusha', 'Tarangire', 'Ngorongoro', 'Serengeti'],
    text: 'The signature Tanzania safari, balancing elephants, the crater, and the open plains.',
  },
  {
    days: '10 days',
    title: 'Safari and Zanzibar',
    stops: ['Tarangire', 'Ngorongoro', 'Serengeti', 'Zanzibar'],
    text: 'A full safari followed by a flight to the coast for a few days of rest.',
  },
  {
    days: '12 days',
    title: 'Climb and safari',
    stops: ['Kilimanjaro', 'Tarangire', 'Ngorongoro', 'Serengeti'],
    text: 'Summit first, then recover on game drives with a private guide and vehicle.',
  },
  {
    days: '7 days',
    title: 'Wild Southern Circuit',
    stops: ['Dar es Salaam', 'Nyerere', 'Ruaha'],
    text: 'Boat safaris, walking trails, and remote camps far from the busier northern parks.',
  },
];

const FAQS = [
  {
    question: 'What is the single best place to visit in Tanzania?',
    answer:
      'For wildlife, the Serengeti is the most famous and the most rewarding on a first safari. Pair it with Ngorongoro Crater and Tarangire for a well-rounded trip.',
  },
  {
    question: 'How many places can I fit into one trip?',
    answer:
      'Distances are long, so we suggest two or three bases for a week and four or five for ten to fourteen days. Fewer, longer stays usually feel better than a rushed route.',
  },
  {
    question: 'Which places are best for a short trip?',
    answer:
      'Tarangire, Lake Manyara, and Arusha National Park are close to Arusha, so they work well for three or four days. Add Ngorongoro if you can stretch to a fifth day.',
  },
  {
    question: 'Can I combine a safari with Kilimanjaro and Zanzibar?',
    answer:
      'Yes. Many guests climb first, recover on safari, and finish on the beach. We arrange the transfers, domestic flights, and a private guide for each part of the journey.',
  },
];

const KEEP_READING = [
  {
    title: 'Travel Guide',
    text: 'Seasons, packing, planning timelines, and practical facts for Tanzania.',
    image: SAFARI_PAGE_IMAGES.gameDrive,
    href: '#travel-guide',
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

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function BestPlaceToVisit() {
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlideIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const nextIndex = (heroSlideIndex + 1) % HERO_SLIDES.length;
    preloadImage(HERO_SLIDES[nextIndex]?.src);
  }, [heroSlideIndex]);

  const heroSlidesToLoad = getHeroSlidesToLoad(heroSlideIndex, HERO_SLIDES.length);

  return (
    <main className="best-place-page">
      {/* Hero */}
      <section className="bp-hero" aria-labelledby="bp-hero-heading">
        <div className="bp-hero__media" aria-hidden="true">
          {HERO_SLIDES.map((slide, index) => {
            if (!heroSlidesToLoad.has(index)) return null;

            const isActive = index === heroSlideIndex;
            return (
              <SafeImage
                key={slide.src}
                className={`bp-hero__image${isActive ? ' bp-hero__image--active' : ''}`}
                src={slide.src}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={isActive ? 'high' : 'auto'}
                decoding={isActive ? 'sync' : 'async'}
              />
            );
          })}
          <div className="bp-hero__overlay" />
        </div>

        <div className="page-container bp-hero__container">
          <div className="bp-hero__content">
            <nav className="bp-hero__breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="bp-hero__breadcrumb-sep" aria-hidden="true">/</span>
              <span>Blog</span>
              <span className="bp-hero__breadcrumb-sep" aria-hidden="true">/</span>
              <span>Best Places to Visit</span>
            </nav>
            <p className="bp-hero__eyebrow">Best places to visit in Tanzania</p>
            <h1 id="bp-hero-heading">
              Ten places that make a trip to
              <br />
              <span className="bp-hero__accent">Tanzania unforgettable.</span>
            </h1>
            <p className="bp-hero__lead">
              From the Serengeti plains and Ngorongoro Crater to Kilimanjaro&apos;s summit and
              the beaches of Zanzibar, here is where our guides send guests first, and how to
              choose between them.
            </p>
            <div className="bp-hero__actions">
              <button
                type="button"
                className="bp-btn bp-btn--primary"
                onClick={() => scrollToSection('bp-top')}
              >
                See the top 10
              </button>
              <a className="bp-btn bp-btn--outline" href="#contact">
                Plan my trip
              </a>
            </div>
          </div>
        </div>

        <div className="bp-hero__stats">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="bp-hero__stat">
              <span className="bp-hero__stat-value">{stat.value}</span>
              <span className="bp-hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* In-page navigation */}
      <nav className="bp-jump" aria-label="Page sections">
        <div className="page-container bp-jump__inner">
          <span className="bp-jump__label">On this page</span>
          <ul className="bp-jump__list">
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

      {/* Best for */}
      <section
        id="bp-best-for"
        className="bp-section bp-bestfor"
        aria-labelledby="bp-bestfor-heading"
      >
        <div className="page-container">
          <Reveal className="bp-section__header">
            <p className="bp-section__eyebrow">Find your match</p>
            <h2 id="bp-bestfor-heading">The best place depends on what you love</h2>
            <p className="bp-section__intro">
              Start with what you most want from the trip, then follow the links to the full
              guides.
            </p>
          </Reveal>
          <ul className="bp-bestfor__grid">
            {BEST_FOR.map((item, index) => (
              <Reveal key={item.title} as="li" className="bp-pick" delay={(index % 4) * 70}>
                <span className="bp-pick__bar" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul className="bp-pick__places">
                  {item.places.map((place) => (
                    <li key={place.href + place.label}>
                      <a href={place.href}>{place.label}</a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Top 10 */}
      <section id="bp-top" className="bp-section bp-top" aria-labelledby="bp-top-heading">
        <div className="page-container">
          <Reveal className="bp-section__header bp-section__header--center">
            <p className="bp-section__eyebrow">Top 10</p>
            <h2 id="bp-top-heading">Tanzania&apos;s best places, ranked</h2>
            <p className="bp-section__intro">
              Our ranking balances wildlife, scenery, access, and how well each place fits into a
              first or second trip.
            </p>
          </Reveal>
          <ol className="bp-top__list">
            {TOP_PLACES.map((place, index) => (
              <Reveal
                key={place.title}
                as="li"
                className={`bp-place${index % 2 === 1 ? ' bp-place--flip' : ''}`}
                variant={index % 2 === 0 ? 'left' : 'right'}
              >
                <div className="bp-place__image">
                  <SafeImage src={place.image} alt={place.title} />
                  <span className="bp-place__rank">{String(place.rank).padStart(2, '0')}</span>
                  <span className="bp-place__tag">{place.tag}</span>
                </div>
                <div className="bp-place__body">
                  <h3>{place.title}</h3>
                  <p className="bp-place__text">{place.text}</p>
                  <dl className="bp-place__meta">
                    <div>
                      <dt>Best time</dt>
                      <dd>{place.bestTime}</dd>
                    </div>
                    <div>
                      <dt>How long</dt>
                      <dd>{place.stay}</dd>
                    </div>
                  </dl>
                  <ul className="bp-place__highlights">
                    {place.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a className="bp-place__link" href={place.href}>
                    Explore {place.title} &rarr;
                  </a>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Regions */}
      <section
        id="bp-regions"
        className="bp-section bp-regions"
        aria-labelledby="bp-regions-heading"
      >
        <div className="page-container">
          <Reveal className="bp-section__header bp-section__header--light">
            <p className="bp-section__eyebrow bp-section__eyebrow--light">Compare regions</p>
            <h2 id="bp-regions-heading">Three ways to experience Tanzania</h2>
            <p className="bp-section__intro bp-section__intro--light">
              Each region has its own pace, crowds, and landscapes. Many guests combine two of
              them.
            </p>
          </Reveal>
          <ul className="bp-regions__grid">
            {REGIONS.map((region, index) => (
              <Reveal
                key={region.title}
                as="li"
                className="bp-region"
                delay={index * 90}
                variant="scale"
              >
                <div className="bp-region__image">
                  <SafeImage src={region.image} alt={region.title} />
                </div>
                <div className="bp-region__body">
                  <span className="bp-region__tag">{region.tag}</span>
                  <h3>{region.title}</h3>
                  <p>{region.text}</p>
                  <dl className="bp-region__facts">
                    {region.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="bp-region__places">
                    {region.places.map((place) => (
                      <li key={place.href}>
                        <a href={place.href}>{place.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Sample routes */}
      <section
        id="bp-routes"
        className="bp-section bp-routes"
        aria-labelledby="bp-routes-heading"
      >
        <div className="page-container">
          <Reveal className="bp-section__header">
            <p className="bp-section__eyebrow">Sample routes</p>
            <h2 id="bp-routes-heading">Putting the places together</h2>
            <p className="bp-section__intro">
              Four starting points we often shape into a private itinerary.
            </p>
          </Reveal>
          <ul className="bp-routes__grid">
            {SAMPLE_ROUTES.map((route, index) => (
              <Reveal key={route.title} as="li" className="bp-route" delay={index * 70}>
                <span className="bp-route__days">{route.days}</span>
                <h3>{route.title}</h3>
                <ol className="bp-route__stops">
                  {route.stops.map((stop) => (
                    <li key={stop}>{stop}</li>
                  ))}
                </ol>
                <p>{route.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="bp-faq" className="bp-section bp-faq" aria-labelledby="bp-faq-heading">
        <div className="page-container bp-faq__inner">
          <Reveal className="bp-section__header">
            <p className="bp-section__eyebrow">FAQs</p>
            <h2 id="bp-faq-heading">Choosing where to go</h2>
            <p className="bp-section__intro">
              Still undecided? Tell us your dates and interests and we will suggest the best
              combination.
            </p>
          </Reveal>
          <div className="bp-faq__list">
            {FAQS.map((item, index) => (
              <Reveal
                key={item.question}
                as="details"
                className="bp-faq__item"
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
      <section className="bp-section bp-more" aria-labelledby="bp-more-heading">
        <div className="page-container">
          <Reveal className="bp-section__header">
            <p className="bp-section__eyebrow">Keep reading</p>
            <h2 id="bp-more-heading">More from the Mori Tours blog</h2>
          </Reveal>
          <ul className="bp-more__grid">
            {KEEP_READING.map((post, index) => (
              <Reveal key={post.title} as="li" className="bp-post" delay={index * 80}>
                <a href={post.href}>
                  <span className="bp-post__image">
                    <SafeImage src={post.image} alt="" />
                  </span>
                  <span className="bp-post__body">
                    <span className="bp-post__title">{post.title}</span>
                    <span className="bp-post__text">{post.text}</span>
                    <span className="bp-post__cta">Read more &rarr;</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bp-cta" aria-labelledby="bp-cta-heading">
        <div className="page-container">
          <Reveal className="bp-cta__inner">
            <p className="bp-cta__eyebrow">Ready when you are</p>
            <h2 id="bp-cta-heading">Let&apos;s turn this list into your itinerary</h2>
            <p>
              Tell us which places caught your eye, along with your dates and group size. We will
              build a private route with the right lodges, guide, and pace.
            </p>
            <div className="bp-cta__actions">
              <a className="bp-btn bp-btn--primary bp-btn--lg" href="#contact">
                Plan my trip
              </a>
              <a className="bp-btn bp-btn--outline bp-btn--lg" href="#packages">
                View packages
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export default BestPlaceToVisit;
