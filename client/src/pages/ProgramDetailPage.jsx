import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { publicApi } from '../api/publicApi';
import { FALLBACK_IMAGES, FALLBACK_PROGRAMS } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

function ProgramDetailPage() {
  const { slug } = useParams();
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fallbackProgram = FALLBACK_PROGRAMS.find((item) => item.slug === slug);

    publicApi
      .getProgram(slug)
      .then((response) => {
        setProgram(response.data?.data || fallbackProgram || null);
      })
      .catch(() => setProgram(fallbackProgram || null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="section-shell py-28">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="section-shell py-28">
        <h1 className="section-title">Program not found</h1>
        <Link to="/programs" className="btn-primary mt-6" data-magnetic>
          Back to Programs
        </Link>
      </div>
    );
  }

  return (
    <>
      <Seo title={program.title} description={program.summary} image={resolveMediaUrl(program.heroImage)} />

      <section className="relative overflow-hidden pt-24">
        <img
          src={resolveMediaUrl(program.heroImage) || FALLBACK_IMAGES.classroom}
          alt={program.title}
          className="h-[52vh] w-full object-cover"
        />
        <div className="section-shell absolute bottom-10 left-0 right-0">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{program.level}</p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold text-on-image-title sm:text-4xl lg:text-5xl">
            {program.title}
          </h1>
        </div>
      </section>

      <section className="section-shell py-14">
        <p className="max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">{program.summary}</p>

        <article className="surface-card mt-8 p-8">
          <p className="whitespace-pre-line text-base leading-relaxed text-slate-700">
            {program.description || 'Detailed curriculum information will be updated soon by the academic team.'}
          </p>
        </article>

        {program.highlights?.length ? (
          <div className="mt-8 rounded-2xl border border-primary/10 bg-primary/5 p-6">
            <h2 className="font-heading text-2xl font-bold text-primary">Program Highlights</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {program.highlights.map((item) => (
                <li key={item} className="rounded-lg bg-white p-3 text-sm shadow-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/admissions" className="btn-primary" data-magnetic>
            Apply for This Program
          </Link>
          <Link to="/programs" className="btn-accent" data-magnetic>
            Browse More Programs
          </Link>
        </div>
      </section>
    </>
  );
}

export default ProgramDetailPage;
