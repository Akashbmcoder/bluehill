import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { publicApi } from '../api/publicApi';
import { FALLBACK_BLOGS, FALLBACK_IMAGES } from '../config/fallbackContent';
import { resolveMediaUrl } from '../utils/url';

function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fallbackBlog = FALLBACK_BLOGS.find((item) => item.slug === slug);
    publicApi
      .getBlog(slug)
      .then((response) => setBlog(response.data?.data || fallbackBlog || null))
      .catch(() => setBlog(fallbackBlog || null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="section-shell py-28">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="section-shell py-28">
        <h1 className="section-title">Blog article not found</h1>
        <Link to="/blogs" className="btn-primary mt-6" data-magnetic>
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <>
      <Seo
        title={blog.seo?.metaTitle || blog.title}
        description={blog.seo?.metaDescription || blog.excerpt}
        keywords={blog.seo?.keywords || blog.tags || []}
        image={resolveMediaUrl(blog.coverImage)}
      />

      <article className="pb-16 pt-28">
        <div className="section-shell max-w-4xl">
          <p className="section-kicker">School Blog</p>
          <h1 className="mt-2 font-heading text-3xl font-bold leading-tight md:text-5xl">{blog.title}</h1>
          <p className="mt-4 text-sm text-slate-500">
            {new Date(blog.publishedAt || Date.now()).toLocaleDateString()}
          </p>

          <img
            src={resolveMediaUrl(blog.coverImage) || FALLBACK_IMAGES.blog}
            alt={blog.title}
            className="mt-8 h-72 w-full rounded-3xl object-cover shadow-soft md:h-[420px]"
          />

          <div className="surface-card mt-10 p-8">
            <div
              className="space-y-4 text-base leading-relaxed text-slate-700"
              dangerouslySetInnerHTML={{
                __html:
                  blog.content ||
                  '<p>Detailed article content will be published here soon. Stay tuned for more school stories and updates.</p>'
              }}
            />
          </div>

          <Link to="/blogs" className="btn-accent mt-8" data-magnetic>
            Back to Blogs
          </Link>
        </div>
      </article>
    </>
  );
}

export default BlogDetailPage;
