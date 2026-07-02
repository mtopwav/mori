import { useEffect, useRef, useState } from 'react';

/**
 * Animates children when they scroll into view.
 * @param {string} [variant] - 'up' | 'fade' | 'left' | 'right' | 'scale'
 */
function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  as: Tag = 'div',
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return undefined;
    }

    const markVisibleIfInView = () => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight - 48 && rect.bottom > 0;
      if (inView) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (markVisibleIfInView()) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === 'fade'
      ? 'reveal--fade'
      : variant === 'left'
        ? 'reveal--left'
        : variant === 'right'
          ? 'reveal--right'
          : variant === 'scale'
            ? 'reveal--scale'
            : '';

  return (
    <Tag
      ref={ref}
      className={`reveal ${variantClass} ${visible ? 'reveal--visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
