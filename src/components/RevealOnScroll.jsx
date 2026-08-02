import { useEffect, useRef } from 'react';

export default function RevealOnScroll({ children, delay = 0, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Both classes cover the two styles used in the HTML files
          entry.target.classList.add('is-visible');
          entry.target.classList.add('active'); 
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    });

    observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  return (
    <div 
      ref={ref} 
      className={`reveal-on-scroll reveal ${className}`} 
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
