import { useEffect, useState } from 'react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div id="scrollup" className={visible ? 'show' : 'hide'}>
      <button
        id="scroll-top"
        type="button"
        className="scroll-to-top"
        aria-label="Scroll to top"
        onClick={handleScrollTop}
      >
        <i className="fa-sharp fa-regular fa-arrow-up-long"></i>
      </button>
    </div>
  );
}
