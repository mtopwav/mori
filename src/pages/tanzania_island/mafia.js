import { useEffect, useState } from 'react';
import Reveal from '../../components/Reveal';
import './mafia.css';
import { IMAGE_FALLBACK, MAFIA_PAGE_IMAGES } from '../../data/destinationImages';

const MAFIA_IMAGES = MAFIA_PAGE_IMAGES;

function SafeImage({ src, alt, className, loading = 'lazy' }) {
  const [imgSrc, setImgSrc] = useState(src);
  const handleError = () => {
    if (imgSrc !== IMAGE_FALLBACK) setImgSrc(IMAGE_FALLBACK);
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

const HERO_STATS = [
  { value: '822 km²', label: 'Marine park', delay: 0 },
  { value: '400+', label: 'Reef fish species', delay: 80 },
  { value: 'Oct–Feb', label: 'Whale shark season', delay: 160 },
  { value: '30 min', label: 'Flight from Dar', delay: 240 },
];

const HIGHLIGHTS = [
  {
    iconImage: MAFIA_IMAGES.marine,
    title: 'Whale Sharks',
    text: 'Swim alongside gentle whale sharks in season — one of the Indian Ocean\'s most sought-after marine encounters.',
    facePosition: 'center 38%',
  },
  {
    iconImage: MAFIA_IMAGES.reef,
    title: 'Chole Bay Diving',
    text: 'Protected waters inside Mafia Island Marine Park — coral walls, swim-throughs, and visibility that rivals the best in East Africa.',
    facePosition: 'center 35%',
  },
  {
    iconImage: MAFIA_IMAGES.coast,
    title: 'Pristine Reefs',
    text: 'Healthy hard and soft corals, reef sharks, and giant groupers — a diver\'s paradise far from the crowds.',
    facePosition: 'center 40%',
  },
  {
    iconImage: MAFIA_IMAGES.beach,
    title: 'Quiet Beaches',
    text: 'Empty stretches of sand on the east coast — palm-backed shores where the pace slows to island time.',
    facePosition: 'center 42%',
  },
  {
    iconImage: MAFIA_IMAGES.chole,
    title: 'Chole Island',
    text: 'Explore ruins, mangrove channels, and a centuries-old Swahili settlement on Mafia\'s historic neighbour islet.',
    facePosition: 'center 45%',
  },
  {
    iconImage: MAFIA_IMAGES.marine,
    title: 'Turtles & Rays',
    text: 'Green and hawksbill turtles nest on Mafia\'s beaches while manta rays and eagle rays glide through Chole Bay.',
    facePosition: 'center 36%',
  },
];

const SEASONS = [
  {
    badge: 'peak',
    title: 'Whale Shark Season',
    months: 'October – February',
    text: 'Warm seas, whale shark aggregations, and excellent diving visibility — the prime window for marine adventures.',
  },
  {
    badge: 'green',
    title: 'Dry Season',
    months: 'June – September',
    text: 'Calm weather and clear water for reef diving and snorkeling — fewer whale sharks but outstanding underwater conditions.',
  },
  {
    badge: 'shoulder',
    title: 'Long Rains',
    months: 'March – May',
    text: 'Heavier rains and quieter lodges. Still warm, with green landscapes and the most exclusive, uncrowded island feel.',
  },
];

const EXPERIENCES = [
  {
    image: MAFIA_IMAGES.marine,
    title: 'Whale Shark Snorkel',
    text: 'Boat out to known aggregation sites and slip into the water beside these gentle giants — a once-in-a-lifetime encounter.',
  },
  {
    image: MAFIA_IMAGES.reef,
    title: 'Marine Park Diving',
    text: 'Explore Chole Bay\'s protected dive sites with local guides — from shallow coral gardens to deeper wall dives.',
  },
  {
    image: MAFIA_IMAGES.beach,
    title: 'Slow Island Retreat',
    text: 'Unplug at a small beach lodge — days of snorkeling, dhow trips, and empty shores without the resort crowds.',
  },
];

const GALLERY_IMAGES = [
  { src: MAFIA_IMAGES.hero, caption: 'Mafia Island Coast' },
  { src: MAFIA_IMAGES.beach, caption: 'Secluded Beach' },
  { src: MAFIA_IMAGES.reef, caption: 'Coral Reef' },
  { src: MAFIA_IMAGES.marine, caption: 'Marine Life' },
  { src: MAFIA_IMAGES.coast, caption: 'Indian Ocean' },
  { src: MAFIA_IMAGES.chole, caption: 'Chole Island' },
];

const GETTING_THERE_ROUTES = [
  'Fly from Dar es Salaam to Mafia Airport (MFA) in Kilindoni — approx. 30 minutes on a scheduled or charter flight',
  'Reachable by boat from Dar es Salaam — a longer but scenic crossing for adventurous travellers',
  'Combine with a southern safari in Nyerere or Mikumi, then fly coast-to-island from Dar',
  'Plan 4–7 nights for diving, whale shark season trips, and unhurried beach time — Mafia rewards a slower pace',
];

function Lightbox({ image, onClose }) {
  if (!image) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="mafia-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={handleBackdropClick}
    >
      <button
        className="mafia-lightbox__close"
        aria-label="Close image viewer"
        onClick={onClose}
      >
        ✕
      </button>
      <img
        className="mafia-lightbox__img"
        src={image.src}
        alt={image.caption}
      />
      <span className="mafia-lightbox__caption">{image.caption}</span>
    </div>
  );
}

function Mafia() {
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="mafia">
      <section className="mafia-hero" aria-labelledby="mafia-hero-heading">
        <div className="mafia-hero__media" aria-hidden="true">
          <img
            className="mafia-hero__img"
            src={MAFIA_IMAGES.hero}
            alt="Turquoise waters and coral reef off Mafia Island"
            loading="eager"
            decoding="async"
          />
          <div className="mafia-hero__overlay" />
        </div>
        <div className="page-container mafia-hero__container">
          <div className="mafia-hero__content">
            <nav className="mafia-hero__breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="mafia-hero__breadcrumb-sep" aria-hidden="true">›</span>
              <a href="#tanzania-island">Island</a>
              <span className="mafia-hero__breadcrumb-sep" aria-hidden="true">›</span>
              <span>Mafia</span>
            </nav>
            <p className="mafia-hero__eyebrow">Southern Tanzania Coast</p>
            <h1 id="mafia-hero-heading">
              Mafia
              <span>Island</span>
            </h1>
            <p className="mafia-hero__lead">
              Quiet reefs, whale sharks, and unspoiled beaches — a slower-paced
              island escape far from the crowds.
            </p>
            <div className="mafia-hero__actions">
              <a className="mafia-btn mafia-btn--primary" href="#contact">
                Plan your Mafia escape
              </a>
              <a className="mafia-btn mafia-btn--outline" href="#mafia-gallery">
                View gallery
              </a>
            </div>
          </div>
        </div>
        <div className="mafia-hero__stats">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="mafia-hero__stat"
              style={{ '--stat-delay': `${stat.delay}ms` }}
            >
              <span className="mafia-hero__stat-value">{stat.value}</span>
              <span className="mafia-hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        id="mafia-overview"
        className="mafia-section mafia-overview"
        aria-labelledby="overview-heading"
      >
        <div className="page-container">
          <div className="mafia-overview__grid">
            <Reveal className="mafia-overview__text">
              <p className="mafia-section__eyebrow">About the island</p>
              <h2 id="overview-heading">Tanzania&apos;s hidden marine sanctuary</h2>
              <p>
                Mafia Island lies south of Zanzibar in the Indian Ocean — a
                low-key alternative for travellers who want world-class reefs
                without the bustle. The Mafia Island Marine Park protects Chole
                Bay and surrounding waters, keeping coral ecosystems remarkably
                intact.
              </p>
              <p>
                Kilindoni, the main settlement, is where flights arrive. From
                there, small lodges and dive centres spread along the coast
                and into Chole Bay. Whether you come for whale sharks, wall
                dives, or simply empty beaches, Mafia delivers an authentic,
                unhurried island experience.
              </p>
              <ul className="mafia-overview__details">
                <Reveal as="li" className="mafia-overview__detail" delay={0}>
                  <span className="mafia-overview__detail-label">Location</span>
                  <span className="mafia-overview__detail-value">Southern coast, Tanzania</span>
                </Reveal>
                <Reveal as="li" className="mafia-overview__detail" delay={80}>
                  <span className="mafia-overview__detail-label">Marine park</span>
                  <span className="mafia-overview__detail-value">822 km² protected</span>
                </Reveal>
                <Reveal as="li" className="mafia-overview__detail" delay={160}>
                  <span className="mafia-overview__detail-label">Main hub</span>
                  <span className="mafia-overview__detail-value">Kilindoni</span>
                </Reveal>
                <Reveal as="li" className="mafia-overview__detail" delay={240}>
                  <span className="mafia-overview__detail-label">Best for</span>
                  <span className="mafia-overview__detail-value">Diving &amp; whale sharks</span>
                </Reveal>
              </ul>
            </Reveal>
            <Reveal className="mafia-overview__image" variant="right" delay={200}>
              <SafeImage
                className="mafia-overview__img"
                src={MAFIA_IMAGES.overview}
                alt="Calm turquoise waters off Mafia Island"
              />
              <span className="mafia-overview__image-accent" aria-hidden="true" />
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="mafia-highlights"
        className="mafia-section mafia-wildlife"
        aria-labelledby="highlights-heading"
      >
        <div className="page-container">
          <Reveal className="mafia-section__header">
            <p className="mafia-section__eyebrow">Island highlights</p>
            <h2 id="highlights-heading">Discover Mafia</h2>
            <p className="mafia-section__intro">
              From whale shark encounters to centuries-old Swahili history —
              six reasons divers and dreamers choose Mafia.
            </p>
          </Reveal>
          <ul className="mafia-wildlife__grid">
            {HIGHLIGHTS.map((item, index) => (
              <Reveal
                key={item.title}
                as="li"
                className="mafia-wildlife__card"
                delay={index * 100}
                variant="scale"
                tabIndex={0}
              >
                <div className="mafia-wildlife__icon-frame">
                  <span className="mafia-wildlife__icon-ring" aria-hidden="true" />
                  <span
                    className="mafia-wildlife__icon"
                    style={{ '--wildlife-face-position': item.facePosition }}
                  >
                    <img src={item.iconImage} alt={item.title} />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="mafia-gallery"
        className="mafia-section mafia-gallery"
        aria-labelledby="gallery-heading"
      >
        <div className="page-container">
          <Reveal className="mafia-section__header">
            <p className="mafia-section__eyebrow">Photo gallery</p>
            <h2 id="gallery-heading">Scenes from Mafia</h2>
            <p className="mafia-section__intro">
              From coral gardens to empty shores — the quiet island in
              every season.
            </p>
          </Reveal>
          <div className="mafia-gallery__grid">
            {GALLERY_IMAGES.map((img, index) => (
              <Reveal
                key={img.caption}
                className="mafia-gallery__item"
                delay={index * 100}
                variant="scale"
                onClick={() => setLightboxImage(img)}
                role="button"
                tabIndex={0}
                aria-label={`View ${img.caption}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxImage(img);
                  }
                }}
              >
                <SafeImage src={img.src} alt={img.caption} />
                <span className="mafia-gallery__caption">{img.caption}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxImage && (
        <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
      )}

      <section
        id="mafia-seasons"
        className="mafia-section mafia-seasons"
        aria-labelledby="seasons-heading"
      >
        <div className="page-container">
          <Reveal className="mafia-section__header">
            <p className="mafia-section__eyebrow">Plan your timing</p>
            <h2 id="seasons-heading">Best time to visit Mafia</h2>
            <p className="mafia-section__intro">
              Warm water year-round — time your trip for whale sharks,
              peak diving visibility, or the quietest island months.
            </p>
          </Reveal>
          <ul className="mafia-seasons__grid">
            {SEASONS.map((season, index) => (
              <Reveal
                key={season.title}
                as="li"
                className="mafia-seasons__card"
                delay={index * 120}
              >
                <span
                  className={`mafia-seasons__card-badge mafia-seasons__card-badge--${season.badge}`}
                >
                  {season.badge === 'peak'
                    ? '★ Peak Season'
                    : season.badge === 'green'
                      ? '🌿 Green Season'
                      : '◐ Shoulder Season'}
                </span>
                <h3>{season.title}</h3>
                <span className="mafia-seasons__card-months">{season.months}</span>
                <p>{season.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="mafia-experiences"
        className="mafia-section mafia-experiences"
        aria-labelledby="experiences-heading"
      >
        <div className="page-container">
          <Reveal className="mafia-section__header">
            <p className="mafia-section__eyebrow">Island experiences</p>
            <h2 id="experiences-heading">Ways to explore Mafia</h2>
            <p className="mafia-section__intro">
              From seasonal whale shark trips to multi-day dive packages —
              Mafia is built for ocean lovers who want space to breathe.
            </p>
          </Reveal>
          <ul className="mafia-experiences__grid">
            {EXPERIENCES.map((exp, index) => (
              <Reveal
                key={exp.title}
                as="li"
                className="mafia-experiences__card"
                delay={index * 120}
              >
                <div className="mafia-experiences__card-image">
                  <SafeImage src={exp.image} alt={exp.title} />
                </div>
                <div className="mafia-experiences__card-body">
                  <h3>{exp.title}</h3>
                  <p>{exp.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="mafia-getting-there"
        className="mafia-section mafia-getting-there"
        aria-labelledby="getting-there-heading"
      >
        <div className="page-container">
          <div className="mafia-getting-there__inner">
            <Reveal className="mafia-getting-there__copy">
              <p className="mafia-section__eyebrow">Getting there</p>
              <h2 id="getting-there-heading">How to reach Mafia</h2>
              <p>
                Mafia is reached by air from Dar es Salaam — there are no
                direct international flights. Most visitors fly in after a
                mainland safari or a few days in Dar.
              </p>
              <ul className="mafia-getting-there__routes">
                {GETTING_THERE_ROUTES.map((route) => (
                  <li key={route}>{route}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="mafia-getting-there__map" variant="right" delay={200}>
              <iframe
                title="Mafia Island location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255168.089654321!2d39.667!3d-7.917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c3a1b2c3d4e5f%3A0x1a2b3c4d5e6f7890!2sMafia%20Island!5e0!3m2!1sen!2stz!4v1700000000000!5m2!1sen!2stz"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mafia-cta" aria-labelledby="mafia-cta-heading">
        <div className="page-container">
          <Reveal variant="scale" delay={0}>
            <div className="mafia-cta__inner">
              <h2 id="mafia-cta-heading">
                Ready for reefs, whale sharks, and quiet shores?
              </h2>
              <p>
                Tell us your travel dates — we&apos;ll design a tailor-made
                Mafia escape with dive trips, seasonal whale shark outings,
                and hand-picked beach lodges.
              </p>
              <a
                className="mafia-btn mafia-btn--primary mafia-btn--lg"
                href="#contact"
              >
                Get a free Mafia quote
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Mafia;
