import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_IMAGES, FALLBACK_PROGRAMS } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

gsap.registerPlugin(ScrollTrigger);

const programIcons = {
  'Pre Primary': 'PP',
  Primary: 'PR',
  'Upper Primary': 'UP',
  'Middle School': 'MS',
  Secondary: 'SC',
  'Senior Secondary': 'SS',
  Extracurricular: 'EX'
};

function ProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const wrapperRef = useRef(null);

  useEffect(() => {
    publicApi
      .getPrograms()
      .then((response) => {
        const apiPrograms = response.data?.data || [];
        setPrograms(apiPrograms.length ? apiPrograms : FALLBACK_PROGRAMS);
      })
      .catch(() => setPrograms(FALLBACK_PROGRAMS));
  }, []);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        '.program-page-card',
        { autoAlpha: 0, y: 40, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.program-page-grid',
            start: 'top 84%'
          }
        }
      );
    }, wrapperRef);

    return () => context.revert();
  }, [programs.length]);

  return (
    <>
      <Seo
        title="Programs"
        description="Explore Bluehill programs from Jr KG to Grade 8 including primary, middle school, sports, and creative pathways."
      />

      <PageHero
        title="Programs Designed for Academic Excellence"
        subtitle="From Jr KG to Grade 8, each stage is designed for strong foundations, confident growth, and joyful learning."
        backgroundImage={FALLBACK_IMAGES.classroom}
      />

      <section ref={wrapperRef} className="section-shell mt-16">
        <div className="rounded-[2rem] bg-[linear-gradient(180deg,#F6F3EE_0%,#EEF1F5_100%)] p-4 sm:p-6 md:p-8">
          <div className="program-page-grid grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {programs.map((program) => (
              <motion.article
                key={program._id}
                className="program-page-card program-card group"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={resolveMediaUrl(program.heroImage) || FALLBACK_IMAGES.classroom}
                    alt={program.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="program-card-overlay absolute inset-0" />
                  <span className="program-icon absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/60 bg-white/85 text-xs font-bold text-accent">
                    {programIcons[program.level] || 'BH'}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{program.level}</p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-ink">{program.title}</h2>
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
                    View Details
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0E2A47,#1F3C88)] p-8 text-white md:p-10">
          <div className="floating-blob absolute -left-10 top-10 h-32 w-32 bg-secondary/35" />
          <div className="floating-blob floating-blob-delayed absolute -right-10 bottom-8 h-36 w-36 bg-accent/30" />
          <div className="relative z-10">
            <h3 className="font-heading text-2xl font-bold md:text-3xl">Admissions Open: Jr KG to Grade 8</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200">
              Schedule an academic consultation with our admissions team and find the right pathway for your child.
            </p>
            <Link to="/admissions" className="btn-primary mt-6" data-magnetic>
              Start Admission Process
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProgramsPage;
