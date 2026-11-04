import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES as DEFAULT_SLIDES } from '../data/destinationImages';
import { getHeroSlidesToLoad, preloadImage } from '../utils/imageLoading';

const SLIDE_INTERVAL_MS = 5500;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function HeroSlideMedia({
  slide,
  isActive,
  classPrefix,
  fallback,
  onAdvance,
}) {
  const videoRef = useRef(null);
  const isVideo = slide.kind === 'video';

  useEffect(() => {
    if (!isVideo) return undefined;
    const video = videoRef.current;
    if (!video) return undefined;

    if (!isActive || prefersReducedMotion()) {
      video.pause();
      return undefined;
    }

    const start = () => {
      try {
        video.currentTime = 0;
      } catch {
        // Metadata is not ready yet; playback still starts at the beginning.
      }
      const pending = video.play();
      if (pending?.catch) {
        pending.catch(() => {});
      }
    };

    if (video.readyState >= 1) {
      start();
      return undefined;
    }

    video.addEventListener('loadedmetadata', start, { once: true });
    return () => video.removeEventListener('loadedmetadata', start);
  }, [isActive, isVideo, slide.src]);

  if (isVideo) {
    return (
      <video
        ref={videoRef}
        className={`${classPrefix}__slide`}
        src={slide.src}
        muted
        playsInline
        autoPlay={isActive}
        preload={isActive ? 'auto' : 'metadata'}
        onEnded={() => {
          if (isActive && !prefersReducedMotion()) onAdvance();
        }}
        onError={() => {
          if (isActive) onAdvance();
        }}
      />
    );
  }

  const handleError = (event) => {
    if (fallback && event.currentTarget.src !== fallback) {
      event.currentTarget.src = fallback;
    }
  };

  return (
    <img
      className={`${classPrefix}__slide${
        isActive ? ` ${classPrefix}__slide--playing` : ''
      }`}
      src={slide.src}
      alt=""
      fetchPriority={isActive ? 'high' : 'auto'}
      decoding={isActive ? 'sync' : 'async'}
      style={{ objectPosition: slide.position ?? 'center center' }}
      onError={handleError}
    />
  );
}

function HeroSlideshow({
  slides = DEFAULT_SLIDES,
  fallback = null,
  onSlideChange,
  classPrefix = 'home-hero',
  showIndicators = true,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slidesToLoad = getHeroSlidesToLoad(activeIndex, slides.length);
  const isVideoPlaylist = slides.length > 0 && slides.every((slide) => slide.kind === 'video');

  useEffect(() => {
    onSlideChange?.(activeIndex);
  }, [activeIndex, onSlideChange]);

  useEffect(() => {
    if (slides[0]?.src && slides[0].kind !== 'video') {
      preloadImage(slides[0].src);
    }
  }, [slides]);

  useEffect(() => {
    const nextIndex = (activeIndex + 1) % slides.length;
    const nextSlide = slides[nextIndex];
    if (nextSlide?.src && nextSlide.kind !== 'video') {
      preloadImage(nextSlide.src);
    }
  }, [activeIndex, slides]);

  useEffect(() => {
    if (isVideoPlaylist || prefersReducedMotion() || slides.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isVideoPlaylist, slides.length]);

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  return (
    <div
      className={`${classPrefix}__slideshow${
        isVideoPlaylist ? ` ${classPrefix}__slideshow--video` : ''
      }`}
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        const shouldLoad = slidesToLoad.has(index);

        return (
          <div
            key={slide.label}
            className={`${classPrefix}__slide-frame${
              isActive ? ` ${classPrefix}__slide-frame--active` : ''
            }`}
          >
            {shouldLoad ? (
              <HeroSlideMedia
                slide={slide}
                isActive={isActive}
                classPrefix={classPrefix}
                fallback={fallback}
                onAdvance={goToNext}
              />
            ) : null}
          </div>
        );
      })}
      {showIndicators ? (
        <div className={`${classPrefix}__indicators`} aria-hidden="true">
          {slides.map((slide, index) => (
            <span
              key={slide.label}
              className={`${classPrefix}__dot${
                index === activeIndex ? ` ${classPrefix}__dot--active` : ''
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default HeroSlideshow;
