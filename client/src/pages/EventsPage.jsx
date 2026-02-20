import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_EVENTS, FALLBACK_IMAGES } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

function EventsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    publicApi
      .getEvents()
      .then((response) => {
        const apiEvents = response.data?.data || [];
        setEvents(apiEvents.length ? apiEvents : FALLBACK_EVENTS);
      })
      .catch(() => setEvents(FALLBACK_EVENTS));
  }, []);

  return (
    <>
      <Seo title="Events" description="Stay updated with Bluehill International School events and academic calendar." />
      <PageHero
        title="Events and Campus Calendar"
        subtitle="Explore our workshops, cultural celebrations, sports fixtures, and academic milestones."
        backgroundImage={FALLBACK_IMAGES.event}
      />

      <section className="section-shell mt-14">
        <div className="space-y-6">
          {events.map((event) => (
            <article key={event._id} className="surface-card overflow-hidden md:flex">
              <img
                src={resolveMediaUrl(event.heroImage) || FALLBACK_IMAGES.event}
                alt={event.title}
                loading="lazy"
                className="h-56 w-full object-cover md:h-auto md:w-72"
              />
              <div className="p-6 md:p-8">
                <p className="text-sm text-secondary">
                  {new Date(event.startDate || Date.now()).toLocaleDateString()}{' '}
                  {event.endDate ? `- ${new Date(event.endDate).toLocaleDateString()}` : ''}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-ink">{event.title}</h2>
                <p className="mt-2 text-sm font-semibold text-accent">{event.location}</p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default EventsPage;
