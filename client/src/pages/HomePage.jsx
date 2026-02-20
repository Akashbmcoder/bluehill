import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import Seo from '../components/Seo';
import { publicApi } from '../api/publicApi';
import { FALLBACK_HERO } from '../config/site';
import {
  FALLBACK_BLOGS,
  FALLBACK_HERO_MEDIA,
  FALLBACK_HOME_SECTIONS,
  FALLBACK_PROGRAMS,
  FALLBACK_TESTIMONIALS,
  FALLBACK_IMAGES
} from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: 'Students', value: 1800 },
  { label: 'Faculty Members', value: 135 },
  { label: 'Clubs and Activities', value: 42 },
  { label: 'Annual Awards', value: 56 }
];

const programIcons = {
  'Pre Primary': 'PP',
  Primary: 'PR',
  'Upper Primary': 'UP',
  'Middle School': 'MS',
  Secondary: 'SC',
  'Senior Secondary': 'SS',
  Extracurricular: 'EX'
};

function resolveHeroAsset(source, fallback = '') {
  if (!source) {
    return fallback;
  }

  if (source.startsWith('http')) {
    return source;
  }

  if (source.startsWith('/videos/') || source.startsWith('/media/') || source.startsWith('/assets/')) {
    return source;
  }

  return resolveMediaUrl(source);
}

function uniqueNonEmpty(items) {
  return Array.from(new Set(items.filter(Boolean)));
}

function SplitHeading({ as: Tag = 'h2', text, className = '', wordClassName = '' }) {
  const words = (text || '').split(/\s+/).filter(Boolean);
  return (
    <Tag className={`split-heading ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="mr-[0.3em] inline-block overflow-hidden align-bottom">
          <span className={`split-word inline-block ${wordClassName}`}>{word}</span>
        </span>
      ))}
    </Tag>
  );
}

function HomePage() {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [saveDataMode, setSaveDataMode] = useState(false);
  const [lowPowerMode, setLowPowerMode] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const wrapperRef = useRef(null);
  const heroRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    publicApi
      .getHome()
      .then((response) => {
        setHomeData(response.data?.data || {});
      })
      .catch(() => {
        setHomeData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    ScrollTrigger.config({
      ignoreMobileResize: true
    });

    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const connection =
      navigator.connection || navigator.mozConnection || navigator.webkitConnection;

    const updateFlags = () => {
      const hardwareThreads = navigator.hardwareConcurrency || 8;
      const deviceMemory = navigator.deviceMemory || 8;
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
      setSaveDataMode(Boolean(connection?.saveData));
      setLowPowerMode(hardwareThreads <= 4 || deviceMemory <= 4);
    };

    updateFlags();

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener('change', updateFlags);
      motionQuery.addEventListener('change', updateFlags);
    } else {
      mobileQuery.addListener(updateFlags);
      motionQuery.addListener(updateFlags);
    }

    connection?.addEventListener?.('change', updateFlags);

    return () => {
      if (mobileQuery.removeEventListener) {
        mobileQuery.removeEventListener('change', updateFlags);
        motionQuery.removeEventListener('change', updateFlags);
      } else {
        mobileQuery.removeListener(updateFlags);
        motionQuery.removeListener(updateFlags);
      }
      connection?.removeEventListener?.('change', updateFlags);
    };
  }, []);

  const hero = useMemo(
    () => ({
      ...FALLBACK_HERO,
      ...(homeData?.sections?.['home.hero'] || FALLBACK_HOME_SECTIONS.hero)
    }),
    [homeData]
  );

  const heroMedia = useMemo(() => {
    const mp4Candidates = uniqueNonEmpty([
      '/videos/7683855-hd_1920_1080_30fps.mp4',
      resolveHeroAsset(hero.videoMp4, ''),
      FALLBACK_HERO_MEDIA.videoMp4
    ]).filter((src) => src.toLowerCase().endsWith('.mp4'));

    const webmCandidates = uniqueNonEmpty([
      resolveHeroAsset(hero.videoWebm, ''),
      FALLBACK_HERO_MEDIA.videoWebm
    ]).filter((src) => src.toLowerCase().endsWith('.webm'));

    const sourceCandidates = [
      ...mp4Candidates.map((src) => ({ src, type: 'video/mp4' })),
      ...webmCandidates.map((src) => ({ src, type: 'video/webm' }))
    ];

    return {
      poster: resolveHeroAsset(hero.posterImage || hero.backgroundImage, FALLBACK_HERO_MEDIA.poster),
      sourceCandidates
    };
  }, [hero]);

  const aboutSection = homeData?.sections?.['home.about'] || FALLBACK_HOME_SECTIONS.about;
  const ctaSection = homeData?.sections?.['home.cta'] || FALLBACK_HOME_SECTIONS.cta;
  const testimonials =
    homeData?.testimonials?.length > 0 ? homeData.testimonials : FALLBACK_TESTIMONIALS;
  const programs = homeData?.programs?.length > 0 ? homeData.programs.slice(0, 6) : FALLBACK_PROGRAMS;
  const blogs = homeData?.blogs?.length > 0 ? homeData.blogs.slice(0, 3) : FALLBACK_BLOGS;

  const heroWords = useMemo(
    () => (hero.headline || '').split(/\s+/).filter(Boolean),
    [hero.headline]
  );

  const accentWordIndex = useMemo(() => {
    const strategicWords = new Set(['future', 'global', 'excellence', 'international', 'leaders']);
    const matchedIndex = heroWords.findIndex((word) =>
      strategicWords.has(word.toLowerCase().replace(/[^a-z]/g, ''))
    );
    if (matchedIndex >= 0) {
      return matchedIndex;
    }
    return heroWords.length > 1 ? 1 : 0;
  }, [heroWords]);

  const disableHeavyMotion = isMobile || prefersReducedMotion || saveDataMode || lowPowerMode;
  const shouldRenderVideo = !videoFailed && heroMedia.sourceCandidates.length > 0;

  useLayoutEffect(() => {
    if (loading) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.set('.split-word', { yPercent: 120, opacity: 0 });

      const heroTimeline = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (disableHeavyMotion) {
        gsap.set('.hero-word', { y: 0, autoAlpha: 1 });

        if (shouldRenderVideo) {
          heroTimeline.fromTo(
            '.hero-video-layer',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.75, ease: 'power2.out' }
          );
        } else {
          heroTimeline.fromTo(
            '.hero-poster-layer',
            { autoAlpha: 0.88 },
            { autoAlpha: 1, duration: 0.5, ease: 'power2.out' }
          );
        }

        heroTimeline
          .fromTo(
            '.hero-subline, .hero-cta, .hero-scroll-indicator',
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' }
          );
      } else {
        if (shouldRenderVideo) {
          heroTimeline.fromTo(
            '.hero-video-layer',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 1.2, ease: 'power2.out' }
          );
        } else {
          heroTimeline.fromTo(
            '.hero-poster-layer',
            { autoAlpha: 0.88 },
            { autoAlpha: 1, duration: 0.8, ease: 'power2.out' }
          );
        }

        heroTimeline
          .fromTo(
            '.hero-word',
            { y: 40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.08, ease: 'power4.out' },
            '-=0.32'
          )
          .fromTo(
            '.hero-subline',
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out' },
            '+=0.4'
          )
          .fromTo(
            '.hero-cta',
            { autoAlpha: 0, scale: 0.95, y: 10 },
            { autoAlpha: 1, scale: 1, y: 0, duration: 0.48, stagger: 0.1, ease: 'power3.out' },
            '-=0.12'
          )
          .fromTo(
            '.hero-scroll-indicator',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
            '-=0.05'
          );
      }

      if (!disableHeavyMotion) {
        gsap.to('.hero-media-parallax', {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-block',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4
          }
        });

        if (shouldRenderVideo) {
          gsap.fromTo(
            '.hero-video-scale',
            { scale: 1 },
            { scale: 1.05, duration: 15, ease: 'none' }
          );
        } else {
          gsap.fromTo(
            '.hero-poster-layer',
            { scale: 1 },
            { scale: 1.05, duration: 15, ease: 'none' }
          );
        }

        gsap.to('.hero-soft-particle', {
          y: '-=10',
          x: '+=5',
          duration: 4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: 0.35
        });
      }

      gsap.utils.toArray('.split-heading').forEach((heading) => {
        const words = heading.querySelectorAll('.split-word');
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.04,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true
          }
        });
      });

      gsap.fromTo(
        '.about-image-panel',
        { autoAlpha: 0, x: -46 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.95,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.about-section-wrap',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.about-content-panel',
        { autoAlpha: 0, x: 46 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.95,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.about-section-wrap',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.utils.toArray('.premium-reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
              once: true
            }
          }
        );
      });

      gsap.fromTo(
        '.program-grid-card',
        { autoAlpha: 0, y: 45, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power4.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.program-grid-wrap',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.achievement-card',
        { autoAlpha: 0, y: 38 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.achievements-wrap',
            start: 'top 86%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.achievement-heading, .achievement-subline',
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.achievements-wrap',
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.blog-card-premium',
        { autoAlpha: 0, y: 32, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          stagger: 0.11,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.blog-grid-wrap',
            start: 'top 88%',
            once: true
          }
        }
      );

      if (!disableHeavyMotion) {
        gsap.to('.testimonial-float', {
          y: -5,
          duration: 2.7,
          yoyo: true,
          repeat: -1,
          stagger: 0.2,
          ease: 'sine.inOut'
        });
      }

      stats.forEach((item, index) => {
        const target = counterRefs.current[index];
        if (!target) {
          return;
        }

        const counterObj = { value: 0 };
        gsap.to(counterObj, {
          value: item.value,
          duration: 2,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: target,
            start: 'top 90%',
            once: true
          },
          onUpdate: () => {
            target.textContent = Math.floor(counterObj.value).toLocaleString();
          }
        });
      });
    }, wrapperRef);

    if (!disableHeavyMotion && heroRef.current) {
      const heroElement = heroRef.current;
      const moveX = gsap.quickTo('.hero-content-parallax', 'x', {
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      const moveY = gsap.quickTo('.hero-content-parallax', 'y', {
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      let rafId = 0;
      let nextX = 0;
      let nextY = 0;

      const onMouseMove = (event) => {
        const rect = heroElement.getBoundingClientRect();
        nextX = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
        nextY = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
        if (rafId) {
          return;
        }

        rafId = requestAnimationFrame(() => {
          moveX(nextX);
          moveY(nextY);
          rafId = 0;
        });
      };

      const onMouseLeave = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        moveX(0);
        moveY(0);
      };

      heroElement.addEventListener('mousemove', onMouseMove);
      heroElement.addEventListener('mouseleave', onMouseLeave);

      return () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
        heroElement.removeEventListener('mousemove', onMouseMove);
        heroElement.removeEventListener('mouseleave', onMouseLeave);
        context.revert();
      };
    }

    return () => context.revert();
  }, [loading, disableHeavyMotion, shouldRenderVideo]);

  return (
    <>
      <Seo
        title="Home"
        description="Bluehill International School offers holistic education from Jr KG to Grade 8 with academics, creativity, sports, and values."
        keywords={['international school', 'bluehill', 'jr kg admissions', 'grade 8 school']}
        image={heroMedia.poster}
      />
      <Helmet>
        <link rel="preload" as="image" href={heroMedia.poster} />
      </Helmet>

      <div ref={wrapperRef}>
        <section
          ref={heroRef}
          className="hero-block relative isolate flex min-h-[84vh] items-end overflow-hidden pb-16 pt-28 text-white md:min-h-[94vh] md:pb-20"
        >
          <img
            src={heroMedia.poster}
            alt="Bluehill campus"
            fetchPriority="high"
            className="hero-poster-layer hero-media-parallax absolute inset-0 h-[120%] w-full object-cover"
          />

          {shouldRenderVideo ? (
            <video
              className="hero-video-layer hero-video-scale hero-media-parallax absolute inset-0 h-[120%] w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroMedia.poster}
              onError={() => setVideoFailed(true)}
            >
              {heroMedia.sourceCandidates.map((source) => (
                <source key={`${source.type}-${source.src}`} src={source.src} type={source.type} />
              ))}
            </video>
          ) : null}

          {!disableHeavyMotion ? <div className="hero-grain-layer absolute inset-0" /> : null}
          <div className="hero-soft-particle absolute left-[12%] top-[24%] h-4 w-4 rounded-full bg-white/30 blur-sm" />
          <div className="hero-soft-particle absolute right-[16%] top-[30%] h-3 w-3 rounded-full bg-accent/40 blur-sm" />
          <div className="hero-soft-particle absolute right-[22%] bottom-[24%] h-5 w-5 rounded-full bg-secondary/35 blur-md" />

          <div className="section-shell hero-content-parallax relative z-10">
            <div className="hero-headline-glow pointer-events-none absolute -left-8 top-8 h-56 w-56 md:h-72 md:w-72" />
            <p className="hero-kicker text-sm font-semibold uppercase tracking-[0.2em] text-on-image-subtext">
              Bluehill International School
            </p>

            <h1 className="mt-4 max-w-5xl font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.015em] text-on-image-title sm:text-[42px] lg:text-[58px] xl:text-[62px]">
              {heroWords.map((word, index) => (
                <span key={`${word}-${index}`} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
                  <span className={`hero-word inline-block ${index === accentWordIndex ? 'hero-word-accent' : ''}`}>
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-subline mt-5 max-w-3xl text-lg font-medium leading-relaxed text-on-image-subtext md:text-xl">
              {hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to={hero.primaryCtaLink}
                className="hero-cta btn-primary"
                data-magnetic
              >
                {hero.primaryCtaLabel}
              </Link>
              <Link to={hero.secondaryCtaLink} className="hero-cta btn-glass" data-magnetic>
                {hero.secondaryCtaLabel}
              </Link>
            </div>

            <div className="hero-scroll-indicator mt-8 hidden items-center gap-3 text-sm text-on-image-subtext md:flex">
              <span className="h-7 w-4 rounded-full border border-white/65 p-1">
                <span className="hero-scroll-dot block h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              Scroll to Explore
            </div>
          </div>
        </section>

        <div className="section-wave -mt-px">
          <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
            <path
              d="M0,64L80,58.7C160,53,320,43,480,42.7C640,43,800,53,960,56C1120,59,1280,53,1360,50.7L1440,48L1440,111L1360,111C1280,111,1120,111,960,111C800,111,640,111,480,111C320,111,160,111,80,111L0,111Z"
              fill="#f6f3ee"
            />
          </svg>
        </div>

        <section className="section-shell about-section-wrap premium-reveal mt-14 lg:mt-20">
          <div className="rounded-[2rem] bg-[linear-gradient(135deg,#F6F3EE,#EEF1F5)] p-4 sm:p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <article className="about-image-panel relative overflow-hidden rounded-3xl shadow-card">
                <img
                  src={FALLBACK_IMAGES.classroom}
                  alt="Bluehill classroom"
                  loading="lazy"
                  className="h-full min-h-[340px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/30 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="section-kicker text-on-image-subtext">About Bluehill</p>
                  <SplitHeading
                    as="h2"
                    text={aboutSection.title || 'Where Excellence Meets Character'}
                    className="mt-2 font-heading text-3xl font-bold leading-tight text-on-image-title md:text-4xl"
                  />
                </div>
              </article>

              <article className="about-content-panel about-float surface-card border border-slate-200 p-7 md:p-9">
                <p className="section-copy text-muted">{aboutSection.text}</p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-primary/15 bg-surface p-4">
                    <p className="font-heading text-3xl font-bold text-accent">42+</p>
                    <p className="mt-1 text-sm uppercase tracking-[0.15em] text-muted">Nationalities</p>
                  </div>
                  <div className="rounded-xl border border-primary/15 bg-surface p-4">
                    <p className="font-heading text-3xl font-bold text-secondary">98%</p>
                    <p className="mt-1 text-sm uppercase tracking-[0.15em] text-muted">Parent Satisfaction</p>
                  </div>
                </div>
                <Link to="/about" className="btn-primary mt-7" data-magnetic>
                  Discover More
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="relative mt-16 overflow-hidden bg-[linear-gradient(180deg,#F6F3EE_0%,#EEF1F5_56%,#F6F3EE_100%)] py-16 md:mt-20 md:py-20">
          <div className="floating-blob absolute left-[8%] top-16 h-36 w-36 bg-secondary/20" />
          <div className="floating-blob floating-blob-delayed absolute bottom-12 right-[8%] h-40 w-40 bg-accent/16" />
          <div className="section-shell relative z-10">
            <p className="section-kicker">Programs</p>
            <h2 className="mt-2 max-w-3xl font-heading text-[2rem] font-bold text-ink md:text-[2.3rem]">
              Academic Pathways for Every Learner
            </h2>
            <p className="section-copy mt-4 max-w-2xl text-muted">
              Structured curriculum, inspiring spaces, and personalized mentoring from foundation years to graduation.
            </p>

            <div className="program-grid-wrap mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
              {programs.map((program) => (
                <motion.article
                  key={program._id}
                  className="program-grid-card program-card group"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={resolveMediaUrl(program.heroImage) || FALLBACK_IMAGES.classroom}
                      alt={program.title}
                      className="program-image-parallax h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="program-card-overlay absolute inset-0" />
                    <span className="program-icon absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/65 bg-white/85 text-sm font-bold text-accent">
                      {programIcons[program.level] || 'BH'}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-sm font-semibold uppercase tracking-[0.15em] text-accent">{program.level}</p>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-ink md:text-[1.35rem]">{program.title}</h3>
                    <p
                      className="mt-3 text-base leading-relaxed text-muted"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {program.summary}
                    </p>
                    <Link to={`/programs/${program.slug}`} className="btn-outline mt-5 w-fit" data-magnetic>
                      Explore Program
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-10">
              <Link to="/programs" className="btn-primary" data-magnetic>
                View All Programs
              </Link>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0E2A47,#1F3C88)] py-14 md:py-16">
          <div className="floating-blob absolute left-[14%] top-12 h-28 w-28 bg-secondary/30" />
          <div className="floating-blob floating-blob-delayed absolute bottom-10 right-[16%] h-32 w-32 bg-accent/20" />
          <div className="section-shell achievements-wrap relative z-10">
            <p className="section-kicker">Achievements</p>
            <h2 className="achievement-heading mt-2 max-w-3xl font-heading text-[2rem] font-bold text-white md:text-[2.35rem]">
              Proven Growth in Foundational Learning and Student Development
            </h2>
            <p className="achievement-subline section-copy mt-4 max-w-2xl text-[#E5ECF5] drop-shadow-[0_3px_12px_rgba(0,0,0,0.35)]">
              Our Jr KG to Grade 8 learners thrive through strong academics, caring mentors, and meaningful co-curricular experiences.
            </p>

            <div className="mt-8 h-px w-full max-w-4xl bg-gradient-to-r from-transparent via-accent/85 to-transparent" />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <article
                  key={stat.label}
                  className="achievement-card achievement-card-enhanced rounded-2xl border border-white/10 bg-white/[0.06] p-6 text-center shadow-glass"
                >
                  <p
                    ref={(element) => {
                      counterRefs.current[index] = element;
                    }}
                    className="bg-gradient-to-r from-accent via-[#E6BE5E] to-[#FFF2CF] bg-clip-text font-heading text-5xl font-bold text-transparent"
                  >
                    0
                  </p>
                  <p className="mt-3 text-lg font-medium text-slate-100">
                    {stat.label}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="section-wave mt-14">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path
              d="M0,48L80,50.7C160,53,320,59,480,56C640,53,800,43,960,38.7C1120,35,1280,37,1360,38.7L1440,40L1440,81L1360,81C1280,81,1120,81,960,81C800,81,640,81,480,81C320,81,160,81,80,81L0,81Z"
              fill="#f6f3ee"
            />
          </svg>
        </div>

        <section className="section-shell premium-reveal mt-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="section-kicker">Latest Blogs</p>
              <h2 className="mt-2 font-heading text-[2rem] font-bold text-ink md:text-[2.35rem]">
                Insights from Campus Life and Learning
              </h2>
              <div className="mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-accent to-accent/35" />
              <p className="section-copy mt-4 max-w-2xl">
                School stories, innovation highlights, and student achievements from the Bluehill community.
              </p>
            </div>
            <div className="flex items-end justify-start lg:justify-end">
              <Link to="/blogs" className="btn-primary" data-magnetic>
                More Blogs
              </Link>
            </div>
          </div>

          <div className="blog-grid-wrap mt-10 grid gap-8 md:grid-cols-3">
            {blogs.map((blog) => (
              <article key={blog._id} className="surface-card blog-card-premium overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={resolveMediaUrl(blog.coverImage) || FALLBACK_IMAGES.blog}
                    alt={blog.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-secondary">
                    {blog.category || 'School News'}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-ink">{blog.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {new Date(blog.publishedAt || Date.now()).toLocaleDateString()}
                  </p>
                  <p
                    className="mt-3 text-base leading-relaxed text-muted"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {blog.excerpt}
                  </p>
                  <Link to={`/blogs/${blog.slug}`} className="btn-primary mt-5" data-magnetic>
                    Read Article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="relative mt-20 overflow-hidden bg-[linear-gradient(135deg,#1F3C88,#0E2A47)] py-16">
          <div className="floating-blob absolute left-[8%] top-14 h-32 w-32 bg-accent/20" />
          <div className="floating-blob floating-blob-delayed absolute bottom-10 right-[10%] h-36 w-36 bg-secondary/35" />
          <div className="section-shell premium-reveal relative z-10">
            <SplitHeading
              text="Voices from the Bluehill Community"
              className="font-heading text-[2rem] font-bold text-white md:text-[2.3rem]"
              wordClassName="text-white"
            />
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-100">
              Parents and students sharing real experiences of growth, confidence, and achievement.
            </p>

            <div className="mt-8">
              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 3200, disableOnInteraction: false }}
                spaceBetween={20}
                slidesPerView={1}
                breakpoints={{
                  900: { slidesPerView: 2 }
                }}
              >
                {testimonials.map((testimonial) => (
                  <SwiperSlide key={testimonial._id}>
                    <article className="testimonial-float h-full rounded-2xl border border-white/25 bg-white/10 p-6 text-white backdrop-blur-xl shadow-glass">
                      <p className="text-[1.04rem] leading-relaxed text-slate-100">"{testimonial.message}"</p>
                      <p className="mt-5 font-semibold text-accent">{testimonial.name}</p>
                      <p className="text-base text-slate-200">{testimonial.designation}</p>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </section>

        <section className="section-shell premium-reveal mt-20 pb-6">
          <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(130deg,#0E2A47,#1F3C88)] p-8 text-white shadow-glass md:p-10">
            <div className="floating-blob absolute -left-12 top-1/2 h-36 w-36 -translate-y-1/2 bg-secondary/35" />
            <div className="floating-blob floating-blob-delayed absolute -right-12 top-8 h-36 w-36 bg-accent/25" />
            <div className="relative z-10">
              <p className="section-kicker text-accent">Admissions Open</p>
              <SplitHeading
                text={ctaSection.title}
                className="mt-2 font-heading text-2xl font-bold text-white md:text-3xl"
              />
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">{ctaSection.text}</p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link to="/admissions" className="btn-primary" data-magnetic>
                  Start Application
                </Link>
                <Link to="/contact" className="btn-glass" data-magnetic>
                  Schedule Campus Tour
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;
