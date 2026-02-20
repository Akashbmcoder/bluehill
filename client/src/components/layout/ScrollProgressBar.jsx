import { useEffect, useRef } from 'react';

function ScrollProgressBar() {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const element = barRef.current;
      if (!element) {
        return;
      }

      if (max <= 0) {
        element.style.transform = 'scaleX(0)';
        return;
      }

      const ratio = Math.max(0, Math.min(1, window.scrollY / max));
      element.style.transform = `scaleX(${ratio})`;
    };

    const scheduleUpdate = () => {
      if (rafId) {
        return;
      }
      rafId = requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-[80] h-[3px] w-full">
      <div
        ref={barRef}
        className="h-full origin-left scale-x-0 bg-gradient-to-r from-accent via-secondary to-primary will-change-transform"
      />
    </div>
  );
}

export default ScrollProgressBar;
