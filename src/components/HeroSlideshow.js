import { useEffect, useState } from 'react';
import { HERO_SLIDES as DEFAULT_SLIDES } from '../data/destinationImages';

const SLIDE_INTERVAL_MS = 5500;

function HeroSlideshow({ slides = DEFAULT_SLIDES, fallback = null, onSlideChange }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    onSlideChange?.(activeIndex);
  }, [activeIndex, onSlideChange]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || slides.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  const handleError = (event) => {
    if (fallback && event.currentTarget.src !== fallback) {
      event.currentTarget.src = fallback;
    }
  };

  return (
    <div className="home-hero__slideshow">
      {slides.map((slide, index) => (
        <div
          key={slide.label}
          className={`home-hero__slide-frame${
            index === activeIndex ? ' home-hero__slide-frame--active' : ''
          }`}
        >
          <img
            className={`home-hero__slide${
              index === activeIndex ? ' home-hero__slide--playing' : ''
            }`}
            src={slide.src}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding={index === 0 ? 'sync' : 'async'}
            style={{ objectPosition: slide.position ?? 'center center' }}
            onError={handleError}
          />
        </div>
      ))}
      <div className="home-hero__indicators" aria-hidden="true">
        {slides.map((slide, index) => (
          <span
            key={slide.label}
            className={`home-hero__dot${index === activeIndex ? ' home-hero__dot--active' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default HeroSlideshow;
