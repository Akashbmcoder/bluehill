import { Link } from 'react-router-dom';
import { SITE } from '../../config/site';

function Footer() {
  return (
    <footer className="relative mt-28 overflow-hidden bg-[linear-gradient(135deg,#0E2A47,#1A3768)] py-16 text-slate-200">
      <div className="floating-blob absolute -left-20 top-10 h-40 w-40 bg-secondary/35" />
      <div className="floating-blob floating-blob-delayed absolute -right-20 bottom-8 h-44 w-44 bg-accent/30" />

      <div className="section-shell relative z-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-heading text-xl font-bold text-white">{SITE.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{SITE.tagline}</p>
        </div>

        <div>
          <p className="font-semibold text-white">Quick Links</p>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link className="transition hover:text-accent" to="/about">
              About Us
            </Link>
            <Link className="transition hover:text-accent" to="/programs">
              Programs
            </Link>
            <Link className="transition hover:text-accent" to="/blogs">
              Blogs
            </Link>
            <Link className="transition hover:text-accent" to="/events">
              Events
            </Link>
          </div>
        </div>

        <div>
          <p className="font-semibold text-white">Contact</p>
          <div className="mt-3 space-y-2 text-sm text-slate-300">
            <p>{SITE.contact.address}</p>
            <p>{SITE.contact.phone}</p>
            <p>{SITE.contact.email}</p>
          </div>
        </div>

        <div>
          <p className="font-semibold text-white">Admissions</p>
          <p className="mt-3 text-sm text-slate-300">
            Applications are open for the 2026-27 academic year.
          </p>
          <Link to="/admissions" className="btn-accent mt-4" data-magnetic>
            Apply Now
          </Link>
        </div>
      </div>

      <div className="section-shell mt-10 border-t border-white/20 pt-5 text-xs text-slate-300">
        <p>&copy; {new Date().getFullYear()} Bluehill International School. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
