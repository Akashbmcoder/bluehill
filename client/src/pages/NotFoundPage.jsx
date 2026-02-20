import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found" description="The page you are looking for does not exist." noIndex />
      <div className="section-shell flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">404 Error</p>
        <h1 className="mt-2 font-heading text-5xl font-bold">Page Not Found</h1>
        <p className="mt-3 max-w-xl text-slate-600">
          The page you requested could not be found. Return to the homepage to continue browsing.
        </p>
        <Link to="/" className="btn-primary mt-6">
          Go to Homepage
        </Link>
      </div>
    </>
  );
}

export default NotFoundPage;
