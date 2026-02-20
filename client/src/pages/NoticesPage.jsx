import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_IMAGES, FALLBACK_NOTICES } from '../config/fallbackContent';

function NoticesPage() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    publicApi
      .getNotices()
      .then((response) => {
        const apiNotices = response.data?.data || [];
        setNotices(apiNotices.length ? apiNotices : FALLBACK_NOTICES);
      })
      .catch(() => setNotices(FALLBACK_NOTICES));
  }, []);

  return (
    <>
      <Seo title="Notices" description="Latest notices, announcements and updates from Bluehill International School." />
      <PageHero
        title="Notices and Announcements"
        subtitle="Important circulars, academic updates, and parent communications in one place."
        backgroundImage={FALLBACK_IMAGES.campus}
      />

      <section className="section-shell mt-14">
        <div className="space-y-4">
          {notices.map((notice) => (
            <article key={notice._id} className="surface-card p-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {notice.category}
                </span>
                {notice.isPinned ? (
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-amber-700">
                    Pinned
                  </span>
                ) : null}
                <span className="text-xs text-slate-500">
                  {new Date(notice.publishedAt || Date.now()).toLocaleDateString()}
                </span>
              </div>
              <h2 className="mt-3 font-heading text-2xl font-bold">{notice.title}</h2>
              <p className="mt-2 whitespace-pre-line text-base leading-relaxed text-slate-600">{notice.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default NoticesPage;
