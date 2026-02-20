import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_GALLERY, FALLBACK_IMAGES } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

function GalleryPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    publicApi
      .getGallery()
      .then((response) => {
        const apiItems = response.data?.data || [];
        setItems(apiItems.length ? apiItems : FALLBACK_GALLERY);
      })
      .catch(() => setItems(FALLBACK_GALLERY));
  }, []);

  return (
    <>
      <Seo title="Gallery" description="View Bluehill campus life, facilities, events and student activities gallery." />
      <PageHero
        title="Campus Gallery"
        subtitle="A visual journey through our classrooms, labs, performing arts, sports arenas, and school events."
        backgroundImage={FALLBACK_IMAGES.campus}
      />

      <section className="section-shell mt-14 pb-4">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((item) => (
            <figure key={item._id} className="mb-4 overflow-hidden rounded-2xl bg-white shadow-soft">
              <img
                src={resolveMediaUrl(item.imageUrl) || FALLBACK_IMAGES.campus}
                alt={item.altText || item.title}
                loading="lazy"
                className="w-full object-cover transition duration-700 hover:scale-105"
              />
              <figcaption className="p-3 text-sm font-medium text-slate-600">{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

export default GalleryPage;
