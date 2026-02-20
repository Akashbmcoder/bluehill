import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/layout/PageHero';
import { publicApi } from '../api/publicApi';
import { FALLBACK_BLOGS, FALLBACK_IMAGES } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

function BlogListPage() {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');

  const fallbackCategories = useMemo(
    () => [...new Set(FALLBACK_BLOGS.map((blog) => blog.category).filter(Boolean))],
    []
  );

  const loadBlogs = (category = '') => {
    publicApi
      .getBlogs(category ? { category } : {})
      .then((response) => {
        const apiBlogs = response.data?.data || [];
        const apiCategories = response.data?.categories || [];

        if (apiBlogs.length) {
          setBlogs(apiBlogs);
          setCategories(apiCategories.length ? apiCategories : fallbackCategories);
          return;
        }

        const filtered = category
          ? FALLBACK_BLOGS.filter((blog) => blog.category === category)
          : FALLBACK_BLOGS;
        setBlogs(filtered);
        setCategories(fallbackCategories);
      })
      .catch(() => {
        const filtered = category
          ? FALLBACK_BLOGS.filter((blog) => blog.category === category)
          : FALLBACK_BLOGS;
        setBlogs(filtered);
        setCategories(fallbackCategories);
      });
  };

  useEffect(() => {
    loadBlogs(activeCategory);
  }, [activeCategory]);

  return (
    <>
      <Seo
        title="Blogs"
        description="Read Bluehill's latest education insights, campus stories, and student success updates."
      />

      <PageHero
        title="School Blog"
        subtitle="News, announcements, educational thought leadership, and stories from Bluehill campus life."
        backgroundImage={FALLBACK_IMAGES.blog}
      />

      <section className="section-shell mt-14">
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setActiveCategory('')}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              !activeCategory
                ? 'bg-accent text-ink shadow-card'
                : 'border border-primary/20 bg-white text-primary hover:bg-primary/5'
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? 'bg-accent text-ink shadow-card'
                  : 'border border-primary/20 bg-white text-primary hover:bg-primary/5'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article key={blog._id} className="surface-card overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={resolveMediaUrl(blog.coverImage) || FALLBACK_IMAGES.blog}
                  alt={blog.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              </div>
              <div className="p-6">
                <p className="text-sm text-muted">
                  {new Date(blog.publishedAt || Date.now()).toLocaleDateString()}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold">{blog.title}</h2>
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
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default BlogListPage;
