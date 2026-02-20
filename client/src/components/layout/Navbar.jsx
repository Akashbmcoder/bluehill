import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/blogs', label: 'Blogs' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!navRef.current) {
      return undefined;
    }

    const moveNavY = gsap.quickTo(navRef.current, 'y', {
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto'
    });
    let rafId = 0;

    const onScroll = () => {
      if (rafId) {
        return;
      }

      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const currentY = window.scrollY;
        const shouldUseLightTheme = currentY > 18;
        setScrolled((previous) => (previous === shouldUseLightTheme ? previous : shouldUseLightTheme));

        const isScrollingDown = currentY > lastScrollY.current && currentY > 130;
        moveNavY(isScrollingDown ? -110 : 0);

        lastScrollY.current = currentY;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const useLightTheme = scrolled || open;

  const desktopLinkClass = ({ isActive }) =>
    `relative rounded-lg px-3 py-2 text-[15px] font-semibold transition-colors duration-300 after:absolute after:bottom-1 after:left-3 after:h-[2px] after:rounded-full after:bg-accent after:transition-all after:duration-300 ${
      useLightTheme
        ? isActive
          ? 'text-ink after:w-[calc(100%-1.5rem)]'
          : 'text-ink/80 after:w-0 hover:text-ink hover:after:w-[calc(100%-1.5rem)]'
        : isActive
          ? 'text-white after:w-[calc(100%-1.5rem)]'
          : 'text-white/90 after:w-0 hover:text-white hover:after:w-[calc(100%-1.5rem)] drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]'
    }`;

  return (
    <header ref={navRef} className="fixed left-0 top-0 z-50 w-full px-2 pt-0 sm:px-4">
      <div
        className={`section-shell rounded-2xl border transition-all duration-300 ${
          useLightTheme
            ? 'border-slate-200 bg-ivory/95 shadow-soft backdrop-blur-xl'
            : 'border-white/25 bg-[linear-gradient(90deg,rgba(14,42,71,0.76),rgba(31,60,136,0.62))] shadow-glass backdrop-blur-xl'
        }`}
      >
        <div className="flex h-16 items-center justify-between lg:h-[74px]">
          <Link
            to="/"
            className={`font-heading text-sm font-bold tracking-[0.12em] md:text-base ${
              useLightTheme ? 'text-ink' : 'text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]'
            }`}
          >
            BLUEHILL INTERNATIONAL
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={desktopLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <Link className="btn-primary ml-2" data-magnetic to="/admissions">
              Admissions
            </Link>
          </nav>

          <button
            type="button"
            className={`group flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden ${
              useLightTheme ? 'border-slate-200 bg-white' : 'border-white/45 bg-white/10'
            }`}
            onClick={() => setOpen((state) => !state)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-[2px] w-full transition ${
                  open ? 'translate-y-[7px] rotate-45' : ''
                } ${useLightTheme ? 'bg-ink' : 'bg-white'}`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[2px] w-full transition ${
                  open ? 'opacity-0' : 'opacity-100'
                } ${useLightTheme ? 'bg-ink' : 'bg-white'}`}
              />
              <span
                className={`absolute left-0 top-[14px] h-[2px] w-full transition ${
                  open ? '-translate-y-[7px] -rotate-45' : ''
                } ${useLightTheme ? 'bg-ink' : 'bg-white'}`}
              />
            </span>
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            open ? 'max-h-96 pb-4' : 'max-h-0'
          }`}
        >
          <div
            className={`grid gap-1 border-t pt-3 ${
              useLightTheme ? 'border-slate-200' : 'border-white/15'
            }`}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-[15px] font-semibold transition ${
                    useLightTheme
                      ? isActive
                        ? 'bg-primary/5 text-ink'
                        : 'text-ink/80 hover:bg-primary/5 hover:text-ink'
                      : isActive
                        ? 'bg-white/20 text-white'
                        : 'text-slate-100 hover:bg-white/12 hover:text-white'
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="btn-primary mt-2 w-full" data-magnetic to="/admissions" onClick={() => setOpen(false)}>
              Admissions
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
