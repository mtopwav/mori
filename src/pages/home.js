import { useState } from 'react';
import Reveal from '../components/Reveal';
import HeroSlideshow from '../components/HeroSlideshow';
import './home.css';
import {
  DESTINATION_IMAGES,
  HERO_IMAGE,
  HERO_SLIDES,
  IMAGE_FALLBACK,
} from '../data/destinationImages';
import { getLocationById, getLocationsGroupedByRegion } from '../data/locations';

const FEATURED_MAINLAND_IDS = ['serengeti', 'ngorongoro', 'mikumi'];
const FEATURED_ISLAND_IDS = ['zanzibar', 'mafia'];

function SafeImage({ src, alt, className, loading = 'lazy' }) {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    if (imgSrc !== IMAGE_FALLBACK) {
      setImgSrc(IMAGE_FALLBACK);
    }
  };

  return (
    <img
      className={className}
      src={imgSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={handleError}
    />
  );
}

const STATS = [
  { value: '12+', label: 'Destinations' },
  { value: '4', label: 'Safari circuits' },
  { value: '100%', label: 'Tailor-made trips' },
  { value: '24/7', label: 'On-ground support' },
];

const STEPS = [
  {
    step: '01',
    title: 'Choose your destination',
    text: 'Browse parks, peaks, and islands across Tanzania — every itinerary starts with where you want to go.',
  },
  {
    step: '02',
    title: 'Design your safari',
    text: 'We craft day-by-day plans around your dates, budget, and travel style — lodge, camping, or luxury.',
  },
  {
    step: '03',
    title: 'Experience Tanzania',
    text: 'Travel with licensed guides, comfortable vehicles, and local expertise from Arusha to Zanzibar.',
  },
];

const WHY_US = [
  {
    title: 'Location-first planning',
    text: 'Tours built around real destinations — not generic packages copied from a brochure.',
  },
  {
    title: 'Local expertise',
    text: 'Based in Arusha at the heart of the Northern Circuit, with guides who know every park.',
  },
  {
    title: 'Flexible itineraries',
    text: 'Safari only, Kilimanjaro trek, beach extension, or the full Tanzania journey — your choice.',
  },
];

function regionLabel(regionId) {
  if (regionId === 'northern') return 'Northern Circuit';
  if (regionId === 'coastal') return 'Coast & Islands';
  return regionId;
}

function FeaturedDestinations({ id, headingId, eyebrow, title, intro, locationIds }) {
  const locations = locationIds.map((locId) => getLocationById(locId)).filter(Boolean);

  return (
    <section id={id} className="home-section home-featured" aria-labelledby={headingId}>
      <div className="page-container">
        <Reveal className="home-section__header">
          <p className="home-section__eyebrow">{eyebrow}</p>
          <h2 id={headingId}>{title}</h2>
          <p className="home-section__intro">{intro}</p>
        </Reveal>
        <ul className="home-featured__grid">
          {locations.map((location, index) => (
            <Reveal
              key={location.id}
              as="li"
              id={location.id}
              className="home-featured__card"
              delay={index * 100}
            >
              <a href={`#${location.id}`} className="home-featured__link">
                <div className="home-featured__image">
                  <SafeImage
                    className="home-featured__img"
                    src={DESTINATION_IMAGES[location.id] || IMAGE_FALLBACK}
                    alt={location.name}
                  />
                  <span className="home-featured__region">{regionLabel(location.regionId)}</span>
                </div>
                <div className="home-featured__body">
                  <h3>{location.name}</h3>
                  <p>{location.summary}</p>
                  <span className="home-featured__cta">View destination →</span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Home() {
  const locationGroups = getLocationsGroupedByRegion();
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const heroSlide = HERO_SLIDES[heroSlideIndex] ?? HERO_SLIDES[0];

  return (
    <div className="home">
      {/* Hero */}
      <section className="home-hero" aria-labelledby="home-hero-heading">
        <div className="home-hero__media" aria-hidden="true">
          <HeroSlideshow
            slides={HERO_SLIDES}
            fallback={HERO_IMAGE}
            onSlideChange={setHeroSlideIndex}
          />
          <div className="home-hero__overlay" />
        </div>
        <div className="page-container home-hero__container">
          <div key={heroSlideIndex} className="home-hero__content">
            <p className="home-hero__eyebrow hero-text-item hero-text-item--1">
              {heroSlide.eyebrow}
            </p>
            <h1 id="home-hero-heading" className="hero-text-item hero-text-item--2">
              {heroSlide.title}
              <span> {heroSlide.titleAccent}</span>
            </h1>
            <p className="home-hero__lead hero-text-item hero-text-item--3">
              {heroSlide.lead}
            </p>
            <div className="home-hero__actions hero-text-item hero-text-item--4">
              <a className="home-btn home-btn--primary" href="#tanzania-mainland">
                Explore destinations
              </a>
              <a className="home-btn home-btn--outline" href="#contact">
                Plan your trip
              </a>
            </div>
          </div>
        </div>
        <div className="home-hero__stats">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="home-hero__stat home-hero__stat--animate"
              style={{ '--stat-delay': `${index * 80}ms` }}
            >
              <span className="home-hero__stat-value">{stat.value}</span>
              <span className="home-hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <FeaturedDestinations
        id="tanzania-mainland"
        headingId="mainland-heading"
        eyebrow="Tanzania Mainland"
        title="Safari parks & peaks"
        intro="Serengeti, Ngorongoro, Mikumi, and the great circuits of the mainland — where the classic Tanzania safari begins."
        locationIds={FEATURED_MAINLAND_IDS}
      />

      <FeaturedDestinations
        id="tanzania-island"
        headingId="island-heading"
        eyebrow="Tanzania Island"
        title="Coast & islands"
        intro="White-sand beaches, Stone Town heritage, and quiet reef islands — Zanzibar and Mafia for the perfect post-safari escape."
        locationIds={FEATURED_ISLAND_IDS}
      />

      {/* Safari circuits */}
      <section
        id="safaris"
        className="home-section home-circuits"
        aria-labelledby="circuits-heading"
      >
        <div className="page-container">
          <Reveal className="home-section__header home-section__header--light" variant="fade">
            <p className="home-section__eyebrow">Explore by region</p>
            <h2 id="circuits-heading">Safari circuits &amp; zones</h2>
            <p className="home-section__intro">
              Tanzania is vast. We organize trips by circuit so you can focus on the
              landscapes and wildlife that matter most to you.
            </p>
          </Reveal>
          <ul className="home-circuits__grid">
            {locationGroups.map(({ region, locations }, index) => (
              <Reveal
                key={region.id}
                as="li"
                className="home-circuits__card"
                delay={index * 120}
                variant="scale"
              >
                <h3>{region.name}</h3>
                <p>{region.description}</p>
                <ul className="home-circuits__places">
                  {locations.slice(0, 4).map((loc) => (
                    <li key={loc.id}>{loc.name}</li>
                  ))}
                  {locations.length > 4 && (
                    <li className="home-circuits__more">+{locations.length - 4} more</li>
                  )}
                </ul>
                <a
                  href={region.id === 'coastal' ? '#tanzania-island' : '#tanzania-mainland'}
                  className="home-circuits__link"
                >
                  See all in {region.name.split(' ')[0]} →
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Trekking */}
      <section
        id="trekking"
        className="home-section home-trekking"
        aria-labelledby="trekking-heading"
      >
        <div className="page-container">
          <Reveal className="home-trekking__inner">
            <div className="home-trekking__copy">
              <p className="home-section__eyebrow">Mountains &amp; trails</p>
              <h2 id="trekking-heading">Kilimanjaro &amp; trekking adventures</h2>
              <p className="home-section__intro">
                Conquer Africa&apos;s highest peak or trek through rainforest and moorland
                on routes tailored to your fitness, timeline, and experience level.
              </p>
            </div>
            <div className="home-trekking__highlights">
              <ul>
                <li>Mount Kilimanjaro — Marangu, Machame, Lemosho &amp; more</li>
                <li>Meru &amp; Ol Doinyo Lengai day and multi-day hikes</li>
                <li>Licensed guides, porters, and safety-first planning</li>
              </ul>
              <a className="home-btn home-btn--primary" href="#contact">
                Plan your trek
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="home-section home-steps" aria-labelledby="steps-heading">
        <div className="page-container">
          <Reveal className="home-section__header">
            <p className="home-section__eyebrow">Simple process</p>
            <h2 id="steps-heading">How your safari comes together</h2>
          </Reveal>
          <ol className="home-steps__list">
            {STEPS.map((item, index) => (
              <Reveal
                key={item.step}
                as="li"
                className="home-steps__item"
                delay={index * 150}
                variant="left"
              >
                <span className="home-steps__number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Why Mori Tours */}
      <section id="about" className="home-section home-why" aria-labelledby="why-heading">
        <div className="page-container">
          <div className="home-why__inner">
            <Reveal className="home-why__copy" variant="right">
              <p className="home-section__eyebrow">Why Mori Tours</p>
              <h2 id="why-heading">Authentic Tanzania, planned with care</h2>
              <p>
                We are a Tanzania-based tour operator specializing in custom travel —
                not one-size-fits-all group tours. Every itinerary reflects the places
                you want to see and the pace you want to travel.
              </p>
            </Reveal>
            <ul className="home-why__grid">
              {WHY_US.map((item, index) => (
                <Reveal
                  key={item.title}
                  as="li"
                  className="home-why__card"
                  delay={index * 120}
                >
                  <span className="home-why__icon" aria-hidden="true">✦</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta" aria-labelledby="cta-heading">
        <div className="page-container">
          <Reveal variant="scale" delay={0}>
            <div className="home-cta__inner">
              <h2 id="cta-heading">Ready to explore Tanzania?</h2>
              <p>
                Tell us your dream destinations and travel dates — we&apos;ll design a
                private safari quote within 24 hours.
              </p>
              <a className="home-btn home-btn--primary home-btn--lg" href="#contact">
                Get a free quote
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Home;
