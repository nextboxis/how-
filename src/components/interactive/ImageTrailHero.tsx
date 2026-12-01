import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { assetUrl } from '../../data/media';
import { IMAGE_TRAIL_IMAGES } from '../../data/siteContent';

/**
 * Native React port of assets/js/image-trail.js for Design Studio hero.
 * Spawns next preloaded image every 100px of cursor travel using lerp(0.1)
 * and GSAP expo.out/power1.out/quint.out timeline.
 */
export function ImageTrailLayer() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const imgEls = Array.from(wrap.querySelectorAll<HTMLImageElement>('img'));
    if (!imgEls.length) return;

    const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;
    const dist = (x1: number, y1: number, x2: number, y2: number) =>
      Math.hypot(x2 - x1, y2 - y1);

    let mousePos = { x: 0, y: 0 };
    let lastMousePos = { x: 0, y: 0 };
    const cacheMousePos = { x: 0, y: 0 };
    let imgPosition = 0;
    let zIndexVal = 1;
    const threshold = 100;
    let rafId = 0;
    let rects = imgEls.map((el) => el.getBoundingClientRect());

    const onMouseMove = (ev: MouseEvent) => {
      mousePos = { x: ev.pageX, y: ev.pageY };
    };

    const onResize = () => {
      imgEls.forEach((el) => {
        gsap.set(el, { scale: 1, x: 0, y: 0, opacity: 0 });
      });
      rects = imgEls.map((el) => el.getBoundingClientRect());
    };

    const showNextImage = () => {
      const el = imgEls[imgPosition];
      const rect = rects[imgPosition] || el.getBoundingClientRect();
      gsap.killTweensOf(el);
      gsap
        .timeline()
        .set(
          el,
          {
            startAt: { opacity: 0, scale: 1 },
            opacity: 1,
            scale: 1,
            zIndex: zIndexVal,
            x: cacheMousePos.x - rect.width / 2,
            y: cacheMousePos.y - rect.height / 2,
          },
          0
        )
        .to(
          el,
          {
            duration: 0.9,
            ease: 'expo.out',
            x: mousePos.x - rect.width / 2,
            y: mousePos.y - rect.height / 2,
          },
          0
        )
        .to(
          el,
          {
            duration: 1,
            ease: 'power1.out',
            opacity: 0,
          },
          0.4
        )
        .to(
          el,
          {
            duration: 1,
            ease: 'quint.out',
            scale: 0.2,
          },
          0.4
        );
    };

    const render = () => {
      const d = dist(mousePos.x, mousePos.y, lastMousePos.x, lastMousePos.y);
      cacheMousePos.x = lerp(cacheMousePos.x || mousePos.x, mousePos.x, 0.1);
      cacheMousePos.y = lerp(cacheMousePos.y || mousePos.y, mousePos.y, 0.1);

      if (d > threshold) {
        showNextImage();
        zIndexVal += 1;
        imgPosition = imgPosition < imgEls.length - 1 ? imgPosition + 1 : 0;
        lastMousePos = { ...mousePos };
      }

      let isIdle = true;
      for (const el of imgEls) {
        if (gsap.isTweening(el) || el.style.opacity !== '0') {
          isIdle = false;
          break;
        }
      }
      if (isIdle && zIndexVal !== 1) {
        zIndexVal = 1;
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      imgEls.forEach((el) => gsap.killTweensOf(el));
    };
  }, []);

  return (
    <div className="image-trail-wrap" ref={wrapRef}>
      {IMAGE_TRAIL_IMAGES.map((src, idx) => (
        <img
          key={src}
          className="image-trail__img"
          src={assetUrl(src)}
          alt={`Trail ${idx + 1}`}
        />
      ))}
    </div>
  );
}
