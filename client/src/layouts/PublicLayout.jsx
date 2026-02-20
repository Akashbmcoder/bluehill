import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollProgressBar from '../components/layout/ScrollProgressBar';

function PublicLayout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isCoarsePointer) {
      return undefined;
    }

    const elements = Array.from(document.querySelectorAll('[data-magnetic]'));
    const cleanup = elements.map((element) => {
      const moveX = gsap.quickTo(element, 'x', {
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      const moveY = gsap.quickTo(element, 'y', {
        duration: 0.22,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      let rafId = 0;
      let nextX = 0;
      let nextY = 0;

      const onMove = (event) => {
        const rect = element.getBoundingClientRect();
        nextX = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
        nextY = (event.clientY - (rect.top + rect.height / 2)) * 0.14;
        if (rafId) {
          return;
        }

        rafId = requestAnimationFrame(() => {
          moveX(nextX);
          moveY(nextY);
          rafId = 0;
        });
      };

      const onLeave = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        moveX(0);
        moveY(0);
      };

      gsap.set(element, { willChange: 'transform' });
      element.addEventListener('mousemove', onMove);
      element.addEventListener('mouseleave', onLeave);

      return () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
        element.removeEventListener('mousemove', onMove);
        element.removeEventListener('mouseleave', onLeave);
        gsap.set(element, { clearProps: 'will-change' });
      };
    });

    return () => {
      cleanup.forEach((dispose) => dispose());
    };
  }, [location.pathname]);

  return (
    <div
      className="min-h-screen text-ink"
      style={{
        background:
          'linear-gradient(180deg, #0E2A47 0px, #1F3C88 120px, #F6F3EE 120px, #F6F3EE 100%)'
      }}
    >
      <ScrollProgressBar />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="pt-20"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default PublicLayout;
