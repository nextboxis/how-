import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Desktop (>=993px) custom follower cursor ported from assets/js/cursor.js.
 * Supports smooth lerp tracking, [data-cursor] 80px blurred badge overlays,
 * interactive link/button hover scale, click compression, and document hide/show.
 */
export function MagicCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 993px)', () => {
      const cursor = cursorRef.current;
      if (!cursor) return;

      const cursorPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      const cursorCurrentPos = { x: cursorPos.x, y: cursorPos.y };
      const cursorSpeed = 0.15;
      const cursorWidth = 14;
      const cursorHeight = 14;
      const cursorOpacity = 0.8;
      const cursorBorderWidth = 1;
      const cursorScale = 1;

      gsap.set(cursor, {
        display: 'flex',
        xPercent: -50,
        yPercent: -50,
        width: cursorWidth,
        height: cursorHeight,
        borderWidth: cursorBorderWidth,
        opacity: cursorOpacity,
      });

      const onMouseMove = (e: MouseEvent) => {
        cursorPos.x = e.clientX;
        cursorPos.y = e.clientY;
        gsap.to(cursor, { duration: 0.3, autoAlpha: 1, overwrite: 'auto' });
      };

      const updateCursor = () => {
        cursorCurrentPos.x += (cursorPos.x - cursorCurrentPos.x) * cursorSpeed;
        cursorCurrentPos.y += (cursorPos.y - cursorCurrentPos.y) * cursorSpeed;
        gsap.set(cursor, {
          x: cursorCurrentPos.x,
          y: cursorCurrentPos.y,
        });
      };

      const isRTL = () => document.documentElement.getAttribute('dir') === 'rtl';

      let activeDataCursorEl: HTMLElement | null = null;
      let activeLinkEl: HTMLElement | null = null;

      const onMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (!target) return;

        const dataCursorEl = target.closest<HTMLElement>('[data-cursor]');
        if (dataCursorEl && dataCursorEl !== activeDataCursorEl) {
          activeDataCursorEl = dataCursorEl;
          let bgColor = '#FF481F';
          const explicit = dataCursorEl.getAttribute('data-cursor-color');
          if (explicit) bgColor = explicit;
          else if (dataCursorEl.closest('.cursor-bg-yellow')) bgColor = '#FFF669';
          else if (dataCursorEl.closest('.cursor-bg-red-2')) bgColor = '#FF535B';
          else if (dataCursorEl.closest('.cursor-white-bg')) bgColor = '#FFF';

          cursor.classList.add('with-blur');
          cursor.innerHTML = '';
          const ballView = document.createElement('div');
          ballView.className = 'ball-view';
          ballView.textContent = dataCursorEl.getAttribute('data-cursor') || '';
          cursor.appendChild(ballView);

          gsap.to(cursor, {
            duration: 0.3,
            xPercent: isRTL() ? 50 : -50,
            yPercent: -60,
            width: 80,
            height: 80,
            opacity: 1,
            borderWidth: 0,
            backdropFilter: 'blur(14px)',
            backgroundColor: bgColor,
          });
          gsap.to(ballView, { duration: 0.3, scale: 1, autoAlpha: 1 });
          return;
        }

        const linkEl = target.closest<HTMLElement>('a, button, .cursor-hover-view');
        if (
          linkEl &&
          !activeDataCursorEl &&
          linkEl !== activeLinkEl &&
          !linkEl.classList.contains('cursor-hide') &&
          linkEl.getAttribute('target') !== '_blank'
        ) {
          activeLinkEl = linkEl;
          gsap.to(cursor, { duration: 0.3, scale: 1.3, opacity: 0.5 });
        }
      };

      const onMouseOut = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const related = e.relatedTarget as HTMLElement | null;

        if (activeDataCursorEl && (!related || !activeDataCursorEl.contains(related))) {
          activeDataCursorEl = null;
          cursor.classList.remove('with-blur');
          gsap.to(cursor, {
            duration: 0.3,
            yPercent: -50,
            width: cursorWidth,
            height: cursorHeight,
            opacity: cursorOpacity,
            borderWidth: cursorBorderWidth,
            backgroundColor: 'var(--dl-bg-dark)',
          });
          cursor.innerHTML = '';
        }

        if (
          activeLinkEl &&
          target &&
          (!related || !activeLinkEl.contains(related))
        ) {
          activeLinkEl = null;
          gsap.to(cursor, {
            duration: 0.3,
            scale: cursorScale,
            opacity: cursorOpacity,
          });
        }
      };

      const onMouseDown = () => {
        gsap.to(cursor, { duration: 0.1, scale: 0.8, ease: 'power2.out' });
      };
      const onMouseUp = () => {
        gsap.to(cursor, { duration: 0.3, scale: cursorScale, ease: 'power2.out' });
      };
      const onDocLeave = () => {
        gsap.to(cursor, { duration: 0.3, autoAlpha: 0 });
      };
      const onDocEnter = () => {
        gsap.to(cursor, { duration: 0.3, autoAlpha: 1 });
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseover', onMouseOver);
      document.addEventListener('mouseout', onMouseOut);
      document.addEventListener('mousedown', onMouseDown);
      document.addEventListener('mouseup', onMouseUp);
      document.addEventListener('mouseleave', onDocLeave);
      document.addEventListener('mouseenter', onDocEnter);
      gsap.ticker.add(updateCursor);

      return () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseover', onMouseOver);
        document.removeEventListener('mouseout', onMouseOut);
        document.removeEventListener('mousedown', onMouseDown);
        document.removeEventListener('mouseup', onMouseUp);
        document.removeEventListener('mouseleave', onDocLeave);
        document.removeEventListener('mouseenter', onDocEnter);
        gsap.ticker.remove(updateCursor);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <div id="magic-cursor" ref={cursorRef} style={{ display: 'none' }} />;
}
