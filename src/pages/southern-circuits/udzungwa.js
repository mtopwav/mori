import { useEffect, useState } from 'react';
import Reveal from '../../components/Reveal';
import './udzungwa.css';
import {
  IMAGE_FALLBACK,
  UDZUNGWA_HERO_SLIDES,
  UDZUNGWA_PAGE_IMAGES,
} from '../../data/destinationImages';

import manyaraForest from '../../assets/images/manyara-forest.jpg';
import meruForest from '../../assets/images/meru-forest.jpg';
import arushaParkForest from '../../assets/images/arusha-park-forest.jpg';
import zanzibarForest from '../../assets/images/zanzibar-forest.jpg';
import eagleFace from '../../assets/images/eagle-face.jpg';

const UDZUNGWA_IMAGES = UDZUNGWA_PAGE_IMAGES;
const HERO_SLIDE_INTERVAL_MS = 5500;

function UdzungwaHeroSlideshow({ slides, fallback }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || slides.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, HERO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const handleError = (event) => {
    if (fallback && event.currentTarget.src !== fallback) {
      event.currentTarget.src = fallback;
    }
  };

  return (
    <div className="udzungwa-hero__slideshow">
      {slides.map((slide, index) => (
        <div
          key={slide.label}
          className={`udzungwa-hero__slide-frame${
            index === activeIndex ? ' udzungwa-hero__slide-frame--active' : ''
          }`}
        >
          <img
            className="udzungwa-hero__slide"
            src={slide.src}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding={index === 0 ? 'sync' : 'async'}
            style={{ objectPosition: slide.position }}
            onError={handleError}
          />
        </div>
      ))}
      <div className="udzungwa-hero__indicators" aria-hidden="true">
        {slides.map((slide, index) => (
          <span
            key={slide.label}
            className={`udzungwa-hero__dot${
              index === activeIndex ? ' udzungwa-hero__dot--active' : ''
            }`}
          />
        ))}
      </div>
    </div>
  );
}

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
  { value: '1,990', label: 'km² rainforest', delay: 0 },
  { value: '170m', label: 'Sanje Falls', delay: 80 },
  { value: 'Eastern Arc', label: 'Biodiversity hotspot', delay: 160 },
  { value: '1992', label: 'National park', delay: 240 },
];

const WILDLIFE = [
  {
    animalFace: manyaraForest,
    title: 'Udzungwa Red Colobus',
    text: 'Endemic to these mountains — troops of red colobus monkeys move through the mid-canopy, often spotted along forest trails.',
    facePosition: 'center 40%',
  },
  {
    animalFace: meruForest,
    title: 'Sanje Mangabey',
    text: 'Discovered in 1979, the Sanje mangabey is found only in Udzungwa — a rare primate highlight for dedicated trackers.',
    facePosition: 'center 42%',
  },
  {
    animalFace: eagleFace,
    title: 'Forest Birdlife',
    text: 'Over 400 bird species including rufous-winged sunbird, Udzungwa partridge, and forest eagles in the Eastern Arc canopy.',
    facePosition: 'center 28%',
  },
  {
    animalFace: UDZUNGWA_IMAGES.waterfall,
    title: 'Sanje Falls',
    text: 'A 170-metre cascade plunges into the forest below — the park\'s signature half-day hike and its most photographed viewpoint.',
    facePosition: 'center 45%',
  },
  {
    animalFace: arushaParkForest,
    title: 'Endemic Flora',
    text: 'Ancient rainforest holds species found nowhere else on Earth — orchids, lobelias, and towering trees in a living museum.',
    facePosition: 'center 35%',
  },
  {
    animalFace: zanzibarForest,
    title: 'Butterflies & Amphibians',
    text: 'Dozens of butterfly species and endemic frogs and chameleons thrive in the moist understorey of the Eastern Arc.',
    facePosition: 'center 38%',
  },
];

const SEASONS = [
  {
    badge: 'peak',
    title: 'Dry Season',
    months: 'June – October',
    text: 'Best hiking conditions — drier trails, clearer views from Sanje Falls lookout, and comfortable forest trekking temperatures.',
  },
  {
    badge: 'green',
    title: 'Green Season',
    months: 'November – March',
    text: 'Lush rainforest at its most vibrant — peak bird activity, newborn primates, and dramatic mist over the mountain ridges.',
  },
  {
    badge: 'shoulder',
    title: 'Shoulder Season',
    months: 'April – May',
    text: 'Long rains make trails muddy and leeches more common — fewer visitors but plan waterproof gear and flexible scheduling.',
  },
];

const EXPERIENCES = [
  {
    image: UDZUNGWA_IMAGES.waterfall,
    title: 'Sanje Falls Trek',
    text: 'Hike through montane forest to the 170-metre Sanje Falls — a half-day trail with swimming holes and panoramic valley views.',
  },
  {
    image: UDZUNGWA_IMAGES.trail,
    title: 'Forest Trail Walks',
    text: 'Guided walks on marked trails through ancient Eastern Arc woodland — primates, birds, and towering trees at every turn.',
  },
  {
    image: UDZUNGWA_IMAGES.forest,
    title: 'Mikumi & Southern Circuit',
    text: 'Pair Udzungwa with Mikumi\'s savanna game drives, Ruaha\'s predators, or Nyerere\'s river safaris for a complete southern itinerary.',
  },
];

const GALLERY_IMAGES = [
  { src: UDZUNGWA_IMAGES.hero, caption: 'Rainforest Canopy' },
  { src: UDZUNGWA_IMAGES.waterfall, caption: 'Sanje Falls' },
  { src: UDZUNGWA_IMAGES.trail, caption: 'Forest Trail' },
  { src: UDZUNGWA_IMAGES.forest, caption: 'Eastern Arc Woodland' },
  { src: UDZUNGWA_IMAGES.overview, caption: 'Mountain Valley' },
  { src: UDZUNGWA_IMAGES.wildlife, caption: 'Montane Forest' },
];

const GETTING_THERE_ROUTES = [
  'Drive from Dar es Salaam via Morogoro and Mikumi (~5–6 hours) — the most common overland route',
  'Udzungwa lies just 60 km from Mikumi town — easy to combine a savanna safari with a rainforest day hike',
  'Continue west to Ruaha or south to Nyerere for a full Southern Circuit after your forest visit',
  'Allow at least 1–2 nights — Sanje Falls trek and shorter forest walks reward unhurried pacing',
];

function Lightbox({ image, onClose }) {
  if (!image) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="udzungwa-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={handleBackdropClick}
    >
      <button
        className="udzungwa-lightbox__close"
        aria-label="Close image viewer"
        onClick={onClose}
      >
        ✕
      </button>
      <img
        className="udzungwa-lightbox__img"
        src={image.src}
        alt={image.caption}
      />
      <span className="udzungwa-lightbox__caption">{image.caption}</span>
    </div>
  );
}

function Udzungwa() {
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="udzungwa">
      <section className="udzungwa-hero" aria-labelledby="udzungwa-hero-heading">
        <div className="udzungwa-hero__media" aria-hidden="true">
          <UdzungwaHeroSlideshow slides={UDZUNGWA_HERO_SLIDES} fallback={IMAGE_FALLBACK} />
          <div className="udzungwa-hero__overlay" />
        </div>
        <div className="page-container udzungwa-hero__container">
          <div className="udzungwa-hero__content">
            <nav className="udzungwa-hero__breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span className="udzungwa-hero__breadcrumb-sep" aria-hidden="true">›</span>
              <a href="#safaris">Southern Circuit</a>
              <span className="udzungwa-hero__breadcrumb-sep" aria-hidden="true">›</span>
              <span>Udzungwa</span>
            </nav>
            <p className="udzungwa-hero__eyebrow">Southern Safari Circuit</p>
            <h1 id="udzungwa-hero-heading">
              Udzungwa
              <span>Mountains</span>
            </h1>
            <p className="udzungwa-hero__lead">
              Tanzania&apos;s rainforest jewel — ancient Eastern Arc woodlands,
              the thundering Sanje Falls, and endemic primates found nowhere
              else on Earth, just beyond Mikumi&apos;s golden plains.
            </p>
            <div className="udzungwa-hero__actions">
              <a className="udzungwa-btn udzungwa-btn--primary" href="#contact">
                Plan your Udzungwa trek
              </a>
              <a className="udzungwa-btn udzungwa-btn--outline" href="#udzungwa-gallery">
                View gallery
              </a>
            </div>
          </div>
        </div>
        <div className="udzungwa-hero__stats">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="udzungwa-hero__stat"
              style={{ '--stat-delay': `${stat.delay}ms` }}
            >
              <span className="udzungwa-hero__stat-value">{stat.value}</span>
              <span className="udzungwa-hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section
        id="udzungwa-overview"
        className="udzungwa-section udzungwa-overview"
        aria-labelledby="overview-heading"
      >
        <div className="page-container">
          <div className="udzungwa-overview__grid">
            <Reveal className="udzungwa-overview__text">
              <p className="udzungwa-section__eyebrow">About the park</p>
              <h2 id="overview-heading">The Galápagos of Africa</h2>
              <p>
                Udzungwa Mountains National Park protects 1,990 km² of Eastern
                Arc rainforest in south-central Tanzania — part of a chain of
                ancient mountains that have been isolated for millions of years.
                The result is extraordinary endemism: species found here exist
                nowhere else on the planet.
              </p>
              <p>
                Unlike the savanna parks of the Northern Circuit, Udzungwa is a
                hiker&apos;s park. There are no game drives — only forest trails,
                waterfall viewpoints, and the chance to track endemic primates
                through misty woodland. It is the perfect counterpoint to Mikumi,
                Ruaha, or Nyerere on a Southern Circuit itinerary.
              </p>
              <ul className="udzungwa-overview__details">
                <Reveal as="li" className="udzungwa-overview__detail" delay={0}>
                  <span className="udzungwa-overview__detail-label">Location</span>
                  <span className="udzungwa-overview__detail-value">Morogoro Region</span>
                </Reveal>
                <Reveal as="li" className="udzungwa-overview__detail" delay={80}>
                  <span className="udzungwa-overview__detail-label">Park size</span>
                  <span className="udzungwa-overview__detail-value">1,990 km²</span>
                </Reveal>
                <Reveal as="li" className="udzungwa-overview__detail" delay={160}>
                  <span className="udzungwa-overview__detail-label">Highlight</span>
                  <span className="udzungwa-overview__detail-value">Sanje Falls (170 m)</span>
                </Reveal>
                <Reveal as="li" className="udzungwa-overview__detail" delay={240}>
                  <span className="udzungwa-overview__detail-label">Best for</span>
                  <span className="udzungwa-overview__detail-value">Hiking &amp; primates</span>
                </Reveal>
              </ul>
            </Reveal>
            <Reveal className="udzungwa-overview__image" variant="right" delay={200}>
              <SafeImage
                className="udzungwa-overview__img"
                src={UDZUNGWA_IMAGES.overview}
                alt="Lush valley in Udzungwa Mountains National Park"
              />
              <span className="udzungwa-overview__image-accent" aria-hidden="true" />
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="udzungwa-wildlife"
        className="udzungwa-section udzungwa-wildlife"
        aria-labelledby="wildlife-heading"
      >
        <div className="page-container">
          <Reveal className="udzungwa-section__header">
            <p className="udzungwa-section__eyebrow">Forest highlights</p>
            <h2 id="wildlife-heading">Endemics, primates &amp; Sanje Falls</h2>
            <p className="udzungwa-section__intro">
              From red colobus troops to 170-metre waterfalls — Udzungwa rewards
              hikers with biodiversity rivalling anywhere in East Africa.
            </p>
          </Reveal>
          <ul className="udzungwa-wildlife__grid">
            {WILDLIFE.map((item, index) => (
              <Reveal
                key={item.title}
                as="li"
                className="udzungwa-wildlife__card"
                delay={index * 100}
                variant="scale"
              >
                <div className="udzungwa-wildlife__icon-frame">
                  <span className="udzungwa-wildlife__icon-ring" aria-hidden="true" />
                  <span
                    className="udzungwa-wildlife__icon"
                    style={{ '--wildlife-face-position': item.facePosition }}
                  >
                    <img src={item.animalFace} alt={item.title} />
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
        id="udzungwa-gallery"
        className="udzungwa-section udzungwa-gallery"
        aria-labelledby="gallery-heading"
      >
        <div className="page-container">
          <Reveal className="udzungwa-section__header">
            <p className="udzungwa-section__eyebrow">Photo gallery</p>
            <h2 id="gallery-heading">Scenes from Udzungwa</h2>
            <p className="udzungwa-section__intro">
              From misty canopy to thundering waterfalls — the landscapes of
              Tanzania&apos;s greatest rainforest park.
            </p>
          </Reveal>
          <div className="udzungwa-gallery__grid">
            {GALLERY_IMAGES.map((img, index) => (
              <Reveal
                key={img.caption}
                className="udzungwa-gallery__item"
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
                <span className="udzungwa-gallery__caption">{img.caption}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lightboxImage && (
        <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
      )}

      <section
        id="udzungwa-seasons"
        className="udzungwa-section udzungwa-seasons"
        aria-labelledby="seasons-heading"
      >
        <div className="page-container">
          <Reveal className="udzungwa-section__header">
            <p className="udzungwa-section__eyebrow">Plan your timing</p>
            <h2 id="seasons-heading">Best time to visit Udzungwa</h2>
            <p className="udzungwa-section__intro">
              The dry season opens the best forest trails — but the rainforest
              has its own beauty in every month of the year.
            </p>
          </Reveal>
          <ul className="udzungwa-seasons__grid">
            {SEASONS.map((season, index) => (
              <Reveal
                key={season.title}
                as="li"
                className="udzungwa-seasons__card"
                delay={index * 120}
              >
                <span
                  className={`udzungwa-seasons__card-badge udzungwa-seasons__card-badge--${season.badge}`}
                >
                  {season.badge === 'peak'
                    ? '★ Peak Season'
                    : season.badge === 'green'
                      ? '🌿 Green Season'
                      : '◐ Shoulder Season'}
                </span>
                <h3>{season.title}</h3>
                <span className="udzungwa-seasons__card-months">{season.months}</span>
                <p>{season.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="udzungwa-experiences"
        className="udzungwa-section udzungwa-experiences"
        aria-labelledby="experiences-heading"
      >
        <div className="page-container">
          <Reveal className="udzungwa-section__header">
            <p className="udzungwa-section__eyebrow">Park experiences</p>
            <h2 id="experiences-heading">Ways to explore Udzungwa</h2>
            <p className="udzungwa-section__intro">
              Waterfall treks, forest walks, and Southern Circuit combinations —
              Udzungwa is Tanzania&apos;s essential rainforest stop.
            </p>
          </Reveal>
          <ul className="udzungwa-experiences__grid">
            {EXPERIENCES.map((exp, index) => (
              <Reveal
                key={exp.title}
                as="li"
                className="udzungwa-experiences__card"
                delay={index * 120}
              >
                <div className="udzungwa-experiences__card-image">
                  <SafeImage src={exp.image} alt={exp.title} />
                </div>
                <div className="udzungwa-experiences__card-body">
                  <h3>{exp.title}</h3>
                  <p>{exp.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="udzungwa-getting-there"
        className="udzungwa-section udzungwa-getting-there"
        aria-labelledby="getting-there-heading"
      >
        <div className="page-container">
          <div className="udzungwa-getting-there__inner">
            <Reveal className="udzungwa-getting-there__copy">
              <p className="udzungwa-section__eyebrow">Getting there</p>
              <h2 id="getting-there-heading">How to reach Udzungwa Mountains</h2>
              <p>
                Udzungwa Mountains National Park lies in the Morogoro Region,
                roughly 60 km south of Mikumi town and 350 km west of Dar es
                Salaam. The park headquarters at Mang&apos;ula is accessible by
                road — no flights required.
              </p>
              <ul className="udzungwa-getting-there__routes">
                {GETTING_THERE_ROUTES.map((route) => (
                  <li key={route}>{route}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="udzungwa-getting-there__map" variant="right" delay={200}>
              <iframe
                title="Udzungwa Mountains National Park location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127500!2d36.85!3d-7.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c8f8e8e8e8e8f%3A0x1234567890abcdef!2sUdzungwa%20Mountains%20National%20Park!5e0!3m2!1sen!2stz!4v1700000000000!5m2!1sen!2stz"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="udzungwa-cta" aria-labelledby="udzungwa-cta-heading">
        <div className="page-container">
          <Reveal variant="scale" delay={0}>
            <div className="udzungwa-cta__inner">
              <h2 id="udzungwa-cta-heading">
                Ready to hike the Eastern Arc?
              </h2>
              <p>
                Tell us your travel dates — we&apos;ll design a tailor-made
                Udzungwa trek with Sanje Falls, forest walks, and Southern
                Circuit connections.
              </p>
              <a
                className="udzungwa-btn udzungwa-btn--primary udzungwa-btn--lg"
                href="#contact"
              >
                Get a free Udzungwa quote
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default Udzungwa;
