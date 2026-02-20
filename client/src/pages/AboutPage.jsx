import { useEffect, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_FACULTY, FALLBACK_GALLERY, FALLBACK_IMAGES } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';
import useScrollReveal from '../hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: '2004', text: 'Bluehill International School founded with 180 learners.' },
  { year: '2010', text: 'Cambridge pathway integrated for middle and secondary school.' },
  { year: '2016', text: 'Innovation Lab, Robotics, and Global Exchange programs launched.' },
  { year: '2023', text: 'Recognized among top international schools for holistic excellence.' }
];

function AboutPage() {
  const [faculty, setFaculty] = useState([]);
  const [gallery, setGallery] = useState([]);
  useScrollReveal('.reveal', `${faculty.length}-${gallery.length}`);

  useEffect(() => {
    Promise.all([publicApi.getFaculty(), publicApi.getGallery()])
      .then(([facultyResponse, galleryResponse]) => {
        const apiFaculty = facultyResponse.data?.data || [];
        const apiGallery = galleryResponse.data?.data || [];
        setFaculty(apiFaculty.length ? apiFaculty.slice(0, 4) : FALLBACK_FACULTY.slice(0, 4));
        setGallery(apiGallery.length ? apiGallery.slice(0, 6) : FALLBACK_GALLERY.slice(0, 6));
      })
      .catch(() => {
        setFaculty(FALLBACK_FACULTY.slice(0, 4));
        setGallery(FALLBACK_GALLERY.slice(0, 6));
      });
  }, []);

  useLayoutEffect(() => {
    const items = gsap.utils.toArray('.timeline-item');
    const animations = items.map((item) =>
      gsap.fromTo(
        item,
        { autoAlpha: 0, x: -30 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.84,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%'
          }
        }
      )
    );

    return () => {
      animations.forEach((animation) => {
        animation.scrollTrigger?.kill();
        animation.kill();
      });
    };
  }, []);

  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Bluehill International School's mission, vision, leadership and campus culture."
      />

      <PageHero
        title="A Global Learning Community Built on Excellence"
        subtitle="Bluehill International School nurtures confident thinkers, compassionate citizens, and future-ready leaders."
        backgroundImage={FALLBACK_IMAGES.campus}
      />

      <section className="section-shell mt-16 grid gap-8 lg:grid-cols-2">
        <article className="surface-card reveal p-8">
          <h2 className="section-title">Our Mission</h2>
          <p className="section-copy mt-4">
            To deliver transformative education that combines global curriculum standards with creativity, ethics,
            and meaningful real-world impact.
          </p>
        </article>

        <article className="surface-card reveal p-8">
          <h2 className="section-title">Our Vision</h2>
          <p className="section-copy mt-4">
            To become a world-class institution where every learner is empowered to lead with purpose, innovation,
            and integrity.
          </p>
        </article>
      </section>

      <section className="section-shell reveal mt-10">
        <div className="surface-card p-8 md:p-10">
          <p className="section-kicker">Principal&apos;s Message</p>
          <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
            At Bluehill, we believe education is not only about academic achievement but about building character,
            resilience, and curiosity. Our faculty partners with families to create a joyful and ambitious learning
            journey for every child.
          </p>
          <p className="mt-5 font-semibold text-primary">Dr. Eleanor Matthews, Principal</p>
        </div>
      </section>

      <section className="section-shell mt-16">
        <h2 className="section-title">Our Journey</h2>
        <div className="mt-8 space-y-6 border-l-2 border-primary/20 pl-6">
          {timeline.map((item) => (
            <div key={item.year} className="timeline-item relative">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-accent" />
              <p className="font-heading text-xl font-bold text-primary">{item.year}</p>
              <p className="mt-2 text-base leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell mt-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="section-title">Faculty Leadership</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {faculty.map((member) => (
            <article key={member._id} className="surface-card overflow-hidden">
              <img
                src={resolveMediaUrl(member.photo) || FALLBACK_IMAGES.faculty}
                alt={member.name}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-heading text-lg font-semibold">{member.name}</h3>
                <p className="text-sm text-secondary">{member.designation}</p>
                <p className="mt-2 text-sm text-muted">{member.department}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell mt-16 pb-4">
        <h2 className="section-title">Infrastructure Gallery</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <img
              key={item._id}
              src={resolveMediaUrl(item.imageUrl)}
              alt={item.altText || item.title}
              loading="lazy"
              className="h-56 w-full rounded-2xl object-cover shadow-soft transition duration-500 hover:scale-[1.02]"
            />
          ))}
        </div>
      </section>
    </>
  );
}

export default AboutPage;
