import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_FACULTY, FALLBACK_IMAGES } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

function FacultyPage() {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    publicApi
      .getFaculty()
      .then((response) => {
        const apiFaculty = response.data?.data || [];
        setFaculty(apiFaculty.length ? apiFaculty : FALLBACK_FACULTY);
      })
      .catch(() => setFaculty(FALLBACK_FACULTY));
  }, []);

  return (
    <>
      <Seo
        title="Faculty"
        description="Meet the experienced educators and mentors guiding learners at Bluehill International School."
      />
      <PageHero
        title="Faculty and Academic Leadership"
        subtitle="Our faculty combines deep subject expertise, global perspective, and student-centered mentorship."
        backgroundImage={FALLBACK_IMAGES.faculty}
      />

      <section className="section-shell mt-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {faculty.map((member) => (
            <article key={member._id} className="surface-card overflow-hidden">
              <img
                src={resolveMediaUrl(member.photo) || FALLBACK_IMAGES.faculty}
                alt={member.name}
                loading="lazy"
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h2 className="font-heading text-2xl font-bold">{member.name}</h2>
                <p className="text-sm font-semibold text-secondary">{member.designation}</p>
                <p className="mt-1 text-xs text-slate-500">{member.department}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default FacultyPage;
