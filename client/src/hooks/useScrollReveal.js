import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function useScrollReveal(selector = '.reveal', dependency = null) {
  useLayoutEffect(() => {
    const elements = gsap.utils.toArray(selector);
    const animations = elements.map((element) =>
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: 34, clipPath: 'inset(0 0 18% 0 round 18px)' },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: 'inset(0 0 0% 0 round 18px)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 86%'
          }
        }
      )
    );

    return () => {
      animations.forEach((animation) => {
        animation.scrollTrigger?.kill();
        animation.kill();
      });
    };
  }, [selector, dependency]);
}

export default useScrollReveal;
