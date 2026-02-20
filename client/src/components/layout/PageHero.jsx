import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FALLBACK_IMAGES } from '../../config/fallbackContent';
import { resolveMediaUrl } from '../../utils/url';

gsap.registerPlugin(ScrollTrigger);

function PageHero({
  title,
  subtitle,
  eyebrow = 'Bluehill International School',
  backgroundImage = FALLBACK_IMAGES.campus
}) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (titleRef.current) {
        const words = (title || '').trim().split(/\s+/);
        titleRef.current.innerHTML = words
          .map((word) => `<span class="page-hero-word inline-block mr-[0.28em]">${word}</span>`)
          .join('');
      }

      gsap.set('.page-hero-word', { yPercent: 120, opacity: 0 });

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo('.page-hero-eyebrow', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6 })
        .to('.page-hero-word', { yPercent: 0, opacity: 1, duration: 0.78, stagger: 0.05 }, '-=0.2')
        .fromTo('.page-hero-subtitle', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6 }, '-=0.4');

      gsap.to('.page-hero-image', {
        yPercent: 12,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }, heroRef);

    return () => context.revert();
  }, [title, subtitle]);

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden pt-32 text-white md:pt-36">
      <img
        src={resolveMediaUrl(backgroundImage)}
        alt="Bluehill campus"
        className="page-hero-image absolute inset-0 h-[118%] w-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-grid bg-[length:24px_24px] opacity-20" />
      <div className="floating-blob absolute left-[8%] top-20 h-32 w-32 bg-secondary/35" />
      <div className="floating-blob floating-blob-delayed absolute bottom-14 right-[10%] h-36 w-36 bg-accent/25" />

      <div className="section-shell relative z-10 pb-20">
        <p className="page-hero-eyebrow text-sm font-semibold uppercase tracking-[0.2em] text-on-image-subtext">
          {eyebrow}
        </p>
        <h1
          ref={titleRef}
          className="mt-4 max-w-4xl font-heading text-3xl font-bold leading-[1.08] tracking-[-0.01em] text-on-image-title sm:text-4xl lg:text-6xl"
        />
        {subtitle ? (
          <p className="page-hero-subtitle mt-5 max-w-3xl text-[1.05rem] leading-relaxed text-on-image-subtext md:text-xl">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default PageHero;
