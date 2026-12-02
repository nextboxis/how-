import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { CustomEase } from 'gsap/CustomEase';
import SplitType from 'split-type';
import { HoverEffectManager } from '../lib/HoverEffectEngine';
import { assetUrl } from '../utils/media';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, CustomEase);
gsap.config({ nullTargetWarn: false });

const BOUNCE_EASE_PATH =
  'M0,0 C0,0 0.014,0.136 0.021,0.226 0.04,0.48 0.046,0.612 0.065,0.867 0.072,0.966 0.075,1.017 0.085,1.115 0.091,1.186 0.096,1.224 0.106,1.293 0.109,1.314 0.112,1.327 0.118,1.346 0.121,1.356 0.125,1.364 0.13,1.371 0.131,1.372 0.135,1.373 0.136,1.372 0.139,1.371 0.143,1.366 0.145,1.362 0.152,1.346 0.157,1.334 0.161,1.316 0.185,1.207 0.194,1.143 0.218,1.03 0.225,0.995 0.23,0.975 0.24,0.941 0.245,0.922 0.25,0.91 0.258,0.892 0.261,0.886 0.264,0.882 0.268,0.877 0.271,0.874 0.273,0.87 0.277,0.869 0.281,0.868 0.288,0.868 0.292,0.869 0.298,0.872 0.303,0.876 0.307,0.882 0.336,0.928 0.353,0.965 0.383,1.012 0.389,1.022 0.396,1.028 0.405,1.035 0.412,1.04 0.419,1.043 0.428,1.046 0.433,1.047 0.437,1.046 0.443,1.045 0.448,1.044 0.453,1.043 0.458,1.041 0.486,1.025 0.503,1.012 0.531,0.996 0.539,0.992 0.545,0.99 0.554,0.987 0.562,0.985 0.568,0.984 0.576,0.983 0.587,0.983 0.595,0.983 0.606,0.985 0.702,1 0.712,1.035 0.77,1.034 0.82,1.032 0.838,1 1,1';

/**
 * Orchestrates all AuraX GSAP ScrollSmoother, ScrollTrigger, SplitType, button
 * hover/elastic physics, hover-reveal cursor tracking, WebGL displacement hover,
 * marquee scroll-velocity modulation, parallax scene, and bottom blur effects
 * for the active route with deterministic cleanup on unmount.
 */
export function useAuraxPageEffects(routeKey: string): void {
  useEffect(() => {
    window.scrollTo(0, 0);

    let disposed = false;
    const splits: SplitType[] = [];
    const cleanups: Array<() => void> = [];
    const hoverManager = new HoverEffectManager();

    // Responsive viewport body classes
    const syncViewportClass = () => {
      if (window.innerWidth < 992) {
        document.body.classList.remove('viewport-lg');
        document.body.classList.add('viewport-sm');
      } else {
        document.body.classList.remove('viewport-sm');
        document.body.classList.add('viewport-lg');
      }
    };
    syncViewportClass();
    window.addEventListener('resize', syncViewportClass);
    cleanups.push(() => window.removeEventListener('resize', syncViewportClass));

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // 1. ScrollSmoother (>=768px)
      mm.add('(min-width: 768px)', () => {
        const wrapper = document.getElementById('smooth-wrapper');
        const content = document.getElementById('smooth-content');
        if (wrapper && content) {
          wrapper.scrollTop = 0;
          wrapper.scrollLeft = 0;
          ScrollTrigger.normalizeScroll(false);
          ScrollSmoother.get()?.kill();
          const smoother = ScrollSmoother.create({
            wrapper,
            content,
            smooth: 2,
            effects: true,
          });
          // Intercept native scrollIntoView / Tab-focus / anchor jumps that shift
          // #smooth-wrapper.scrollTop directly and desync ScrollSmoother & ScrollTrigger.
          const onWrapperScroll = () => {
            if (wrapper.scrollTop !== 0) {
              const delta = wrapper.scrollTop;
              wrapper.scrollTop = 0;
              smoother.scrollTop(smoother.scrollTop() + delta);
              ScrollTrigger.update();
            }
          };
          wrapper.addEventListener('scroll', onWrapperScroll, { passive: true });
          return () => {
            wrapper.removeEventListener('scroll', onWrapperScroll);
            smoother.kill();
          };
        }
      });

      // 2. Text animations (.text-anim-effect)
      const textEls = gsap.utils.toArray<HTMLElement>('.text-anim-effect');
      textEls.forEach((el) => {
        const effect = el.dataset.effect || 'fade-in';
        const duration = parseFloat(el.dataset.duration || '1') || 1;
        const delay = parseFloat(el.dataset.delay || '0') || 0;
        const split = el.dataset.split || 'none';
        const ease = el.dataset.ease || 'power4.out';

        if (split !== 'none' && !el.classList.contains('is-splitted')) {
          const instance = new SplitType(el, { types: 'lines,words,chars' });
          splits.push(instance);
          el.classList.add('is-splitted');
        }

        if (effect === 'effect-3d' && split !== 'none') {
          const items = el.querySelectorAll(`.${split}`);
          gsap.set(el, { perspective: 1000 });
          gsap.fromTo(
            items,
            {
              opacity: 0,
              rotationX: -80,
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
            },
            {
              scrollTrigger: { trigger: el, start: 'top 95%', once: true },
              opacity: 1,
              rotationX: 0,
              duration,
              delay,
              ease,
              stagger: 0.1,
              clearProps: 'transform,opacity',
            }
          );
        } else if (effect === 'blur-effect') {
          if (!el.classList.contains('is-splitted')) {
            const instance = new SplitType(el, { types: 'chars' });
            splits.push(instance);
            el.classList.add('is-splitted');
          }
          const blurChars = el.querySelectorAll('.char');
          if (blurChars.length) {
            gsap.fromTo(
              blurChars,
              { opacity: 0, filter: 'blur(10px)' },
              {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 95%',
                  once: true,
                },
                opacity: 1,
                filter: 'blur(0px)',
                duration: Math.min(duration, 1.2),
                delay,
                ease,
                stagger: 0.02,
                clearProps: 'filter,opacity',
              }
            );
          }
        } else if (effect === 'fade-in') {
          const targets = split !== 'none' ? el.getElementsByClassName(split) : el;
          gsap.fromTo(
            targets,
            { opacity: 0, y: 40 },
            {
              scrollTrigger: { trigger: el, start: 'top 95%', once: true },
              opacity: 1,
              y: 0,
              duration,
              delay,
              ease,
              stagger: split !== 'none' ? 0.05 : 0,
              clearProps: 'transform,opacity',
            }
          );
        }
      });

      // 3. Reveal elements ([data-animate])
      document.querySelectorAll<HTMLElement>('[data-animate]').forEach((elem) => {
        const getFloat = (attr: string, def: number) => {
          const val = elem.getAttribute(attr);
          return val !== null ? parseFloat(val) : def;
        };
        const duration = getFloat('data-duration', 0.6);
        const delay = getFloat('data-delay', 0);
        const offset = getFloat('data-offset', 60);
        const rotation = getFloat('data-rotation', 0);
        const instant =
          elem.hasAttribute('data-instant') && elem.getAttribute('data-instant') !== 'false';
        const direction = elem.getAttribute('data-direction') || 'down';

        const fromVars: gsap.TweenVars = {
          opacity: 0,
          filter: 'blur(12px)',
          ...(direction === 'left'
            ? { x: -offset }
            : direction === 'right'
              ? { x: offset }
              : direction === 'up'
                ? { y: -offset }
                : { y: offset }),
          ...(rotation ? { rotation } : {}),
        };

        const toVars: gsap.TweenVars = {
          opacity: 1,
          filter: 'blur(0px)',
          x: 0,
          y: 0,
          rotation: 0,
          duration,
          delay,
          ease: 'power2.out',
          clearProps: 'filter,transform,opacity',
        };

        if (!instant) {
          toVars.scrollTrigger = {
            trigger: elem,
            start: 'top bottom',
            once: true,
          };
        }

        gsap.fromTo(elem, fromVars, toVars);
      });

      // 4. Zoom-in pinned section (.zoom-in-section-effect)
      const zoomSection = document.querySelector<HTMLElement>('.zoom-in-section-effect');
      const zoomText = document.querySelector<HTMLElement>('.section-zoom-text');
      if (zoomSection && zoomText) {
        const effectType = (zoomText.getAttribute('data-effect') || 'blur').toLowerCase();
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: zoomSection,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: 'bottom+=50 top',
          },
        });

        if (effectType === 'blur') {
          const splitInst = new SplitType(zoomText, { types: 'lines,chars' });
          splits.push(splitInst);
          const chars = splitInst.chars || [];
          gsap.fromTo(
            chars,
            { opacity: 0.15, filter: 'blur(8px)' },
            {
              scrollTrigger: {
                trigger: zoomSection,
                scrub: 1,
                start: 'top 90%',
                end: 'center 55%',
              },
              ease: 'none',
              opacity: 1,
              filter: 'blur(0px)',
              stagger: 0.04,
            }
          );
        }

        tl.to(zoomText, {
          scale: 40,
          opacity: 0,
          ease: 'power4.inOut',
          delay: 0.35,
          duration: 0.75,
        });

        tl.to(
          zoomSection,
          {
            backgroundColor: '#121212',
            duration: 0.45,
          },
          '-=0.50'
        );
      }

      // 5. Panel pinning (.dl-panel-pin on >=1199px)
      mm.add('(min-width: 1199px)', () => {
        const panels = document.querySelectorAll<HTMLElement>('.dl-panel-pin');
        const lastIndex = panels.length - 1;
        panels.forEach((section, index) => {
          const startVal = section.dataset.start || 'top 10%';
          const endVal = section.dataset.end || 'bottom 99%';
          const endTrigger = section.dataset.endTrigger || section;
          const shouldPin = section.hasAttribute('data-pin');
          const targetScale = section.dataset.scale;
          const shouldScale = Boolean(targetScale) && index !== lastIndex;

          const tl = gsap.timeline();
          if (shouldScale && targetScale) {
            tl.to(section, {
              scale: parseFloat(targetScale),
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 0',
                end: endVal,
                endTrigger,
                scrub: 1,
              },
            });
          }
          if (shouldPin) {
            tl.to(section, {
              scrollTrigger: {
                trigger: section,
                pin: true,
                pinSpacing: false,
                start: startVal,
                end: endVal,
                endTrigger,
                scrub: 1,
              },
            });
          }
        });
      });

      // 6. Image parallax (.dl-parallax)
      gsap.utils.toArray<HTMLElement>('.dl-parallax').forEach((section) => {
        const media = section.querySelector('img');
        if (!media) return;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom center',
              scrub: 1,
            },
          })
          .to(media, { scale: 1.15, ease: 'none' });
      });

      // 7. Image scale-up on scroll (.scale-up-img)
      document.querySelectorAll<HTMLElement>('.scale-up-img').forEach((section) => {
        const target = section.querySelector('.scale-up');
        if (!target) return;
        gsap.to(target, {
          scale: 1.15,
          scrollTrigger: {
            trigger: section,
            start: 'top bottom-=100',
            end: 'bottom center',
            scrub: 1,
            once: true,
          },
          ease: 'none',
        });
      });

      // 8. Full-bleed expansion (.full-bleed)
      document.querySelectorAll<HTMLElement>('.full-bleed').forEach((item) => {
        gsap.set(item, {
          position: 'relative',
          left: '50%',
          transform: 'translate(-50%, 0)',
          width: 'auto',
        });
        gsap.to(item, {
          width: '100vw',
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            scrub: 0,
            start: 'top bottom',
            end: 'bottom bottom',
          },
        });
      });

      // 9. Hero horizontal split scroll (.design-studio-hero & .branding-agency-hero)
      const bindHeroSplit = (selector: string, dirs: Array<'left' | 'right'>) => {
        const spans = document.querySelectorAll(`${selector} .hero-title span`);
        if (!spans.length) return;
        gsap
          .timeline({
            scrollTrigger: {
              trigger: selector,
              start: 'top center',
              end: 'bottom top',
              scrub: 1,
            },
          })
          .to(spans, {
            x: (index: number) => (dirs[index] === 'right' ? 150 : -150),
            ease: 'none',
          });
      };
      bindHeroSplit('.design-studio-hero', ['left', 'right']);
      bindHeroSplit('.branding-agency-hero', ['left', 'right', 'left']);

      // 10. Footer bounce email animation (.bounce-text-anim)
      const bounceEl = document.querySelector<HTMLElement>('.bounce-text-anim');
      if (bounceEl) {
        const splitText = new SplitType(bounceEl, { types: 'chars' });
        splits.push(splitText);
        const customEase = CustomEase.create('auraxBounce', BOUNCE_EASE_PATH);
        gsap.fromTo(
          splitText.chars || [],
          { yPercent: 20, autoAlpha: 0, rotateX: 90 },
          {
            yPercent: 0,
            autoAlpha: 1,
            rotateX: 0,
            duration: 1.6,
            ease: customEase,
            stagger: 0.12,
            scrollTrigger: {
              trigger: '.footer-area',
              start: 'top 95%',
              once: true,
            },
          }
        );
      }

      // 11. Bottom blur hide near footer (>=992px)
      mm.add('(min-width: 992px)', () => {
        const bottomBlur = document.querySelector<HTMLElement>('.blur-container');
        const footerSection = document.querySelector<HTMLElement>(
          '.footer-section, .branding-agency-footer'
        );
        if (bottomBlur && footerSection) {
          bottomBlur.classList.remove('hide-blur');
          ScrollTrigger.create({
            trigger: footerSection,
            start: 'top bottom',
            onEnter: () => bottomBlur.classList.add('hide-blur'),
            onLeaveBack: () => bottomBlur.classList.remove('hide-blur'),
          });
        }
      });

      // 12. Velocity-modulated marquees (.dl-marquee-wrap)
      const clampVel = gsap.utils.clamp(1, 6);
      document.querySelectorAll<HTMLElement>('.dl-marquee-wrap').forEach((wrapEl) => {
        const inner = wrapEl.querySelector<HTMLElement>('.dl-marquee-inner');
        if (!inner) return;
        const dirAttr = wrapEl.dataset.direction || 'right';
        const speed = parseFloat(wrapEl.dataset.speed || '40') || 40;
        const range = parseFloat(wrapEl.dataset.range || '50') || 50;
        const hover = wrapEl.dataset.hover || 'none';
        const dirTween = dirAttr === 'left' ? `-=${range}%` : `+=${range}%`;
        const wrapVal = gsap.utils.wrap(0, range);

        const timeline = gsap.timeline().add(
          gsap.to(inner, {
            duration: speed,
            ease: 'none',
            x: dirTween,
            modifiers: {
              x: (x: string) => `${wrapVal(parseFloat(x))}%`,
            },
            repeat: -1,
          }),
          0
        );

        const controller = gsap.to(timeline, {
          duration: 1.5,
          timeScale: 1,
          paused: true,
        });

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            timeline.timeScale(clampVel(Math.abs(self.getVelocity() / 200)));
            controller.invalidate().restart();
          },
        });

        if (hover === 'pause') {
          const onEnter = () => timeline.pause();
          const onLeave = () => timeline.resume();
          wrapEl.addEventListener('mouseenter', onEnter);
          wrapEl.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            wrapEl.removeEventListener('mouseenter', onEnter);
            wrapEl.removeEventListener('mouseleave', onLeave);
          });
        }
      });
    });

    // 13. Elastic buttons (.btn-elastic-effect)
    document.querySelectorAll<HTMLElement>('.btn-elastic-effect').forEach((button) => {
      const onMove = (event: MouseEvent) => {
        const maxMove = parseFloat(button.dataset.max || '20') || 20;
        const rect = button.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const moveX = ((mouseX - rect.width / 2) / rect.width) * maxMove;
        const moveY = ((mouseY - rect.height / 2) / rect.height) * maxMove;
        gsap.to(button, {
          duration: 0.3,
          x: moveX,
          y: moveY,
          scale: 1.1,
          ease: 'elastic.out(1, 0.4)',
        });
      };
      const onLeave = () => {
        gsap.to(button, {
          duration: 0.3,
          x: 0,
          y: 0,
          scale: 1,
          ease: 'elastic.out(1, 0.4)',
        });
      };
      button.addEventListener('mousemove', onMove);
      button.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        button.removeEventListener('mousemove', onMove);
        button.removeEventListener('mouseleave', onLeave);
      });
    });

    // 14. Button cursor-origin fill span (.btn-bg-move-effect, .default-btn)
    document.querySelectorAll<HTMLElement>('.btn-bg-move-effect, .default-btn').forEach((btn) => {
      let span = btn.querySelector<HTMLSpanElement>(':scope > span.btn-hover-fill');
      if (!span) {
        span = document.createElement('span');
        span.className = 'btn-hover-fill';
        btn.appendChild(span);
      }
      const updateOrigin = (event: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        if (span) {
          span.style.top = `${event.clientY - rect.top}px`;
          span.style.left = `${event.clientX - rect.left}px`;
        }
      };
      btn.addEventListener('mouseenter', updateOrigin);
      btn.addEventListener('mouseout', updateOrigin);
      cleanups.push(() => {
        btn.removeEventListener('mouseenter', updateOrigin);
        btn.removeEventListener('mouseout', updateOrigin);
        if (span && span.parentElement === btn) {
          btn.removeChild(span);
        }
      });
    });

    // 15. Hover image reveal (.hover-reveal-item on >=992px)
    if (window.innerWidth >= 992) {
      document.querySelectorAll<HTMLElement>('.hover-reveal-item').forEach((item) => {
        let rafId = 0;
        let lastX = 0;
        let lastY = 0;
        const onMove = (event: MouseEvent) => {
          lastX = event.clientX;
          lastY = event.clientY;
          if (rafId) return;
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            const imgEl = item.querySelector<HTMLElement>('.dl-hover-reveal-img');
            if (!imgEl) return;
            const box = item.getBoundingClientRect();
            const dx = lastX - box.left;
            const dy = lastY - box.top;
            imgEl.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
          });
        };
        item.addEventListener('mousemove', onMove);
        cleanups.push(() => {
          if (rafId) cancelAnimationFrame(rafId);
          item.removeEventListener('mousemove', onMove);
        });
      });
    }

    // 16. WebGL displacement image hover (.dl-img-hover)
    document.querySelectorAll<HTMLElement>('.dl-img-hover').forEach((container) => {
      const onEnter = () => {
        const existing = hoverManager.getEffect(container);
        if (existing) {
          existing.next();
          return;
        }
        const img = container.querySelector<HTMLImageElement>('img');
        const thumbUrl = container.dataset.thumb || img?.getAttribute('src');
        if (!img || !thumbUrl) return;

        const initNow = () => {
          const ratio =
            img.naturalHeight && img.naturalWidth
              ? img.naturalHeight / img.naturalWidth
              : img.height && img.width
                ? img.height / img.width
                : 1;
          const effect = hoverManager.initEffect({
            parent: container,
            image1: thumbUrl,
            image2: thumbUrl,
            displacementImage:
              container.dataset.displacement || assetUrl('assets/img/displacement/14.jpg'),
            intensity: parseFloat(container.dataset.intensity || '0.5') || 0.5,
            speedIn: 0.8,
            speedOut: 0.8,
            easing: 'power3.out',
            imagesRatio: ratio,
          });
          effect?.next();
        };

        if (img.complete) {
          initNow();
        } else {
          img.addEventListener('load', initNow, { once: true });
        }
      };
      const onLeave = () => {
        hoverManager.getEffect(container)?.previous();
      };
      container.addEventListener('mouseenter', onEnter);
      container.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        container.removeEventListener('mouseenter', onEnter);
        container.removeEventListener('mouseleave', onLeave);
      });
    });

    // 17. Hero mouse parallax (.scene + .layer[data-depth])
    document.querySelectorAll<HTMLElement>('.scene').forEach((sceneEl) => {
      const layers = sceneEl.querySelectorAll<HTMLElement>('.layer');
      if (!layers.length) return;
      const onMove = (e: MouseEvent) => {
        const rect = sceneEl.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        layers.forEach((layer) => {
          const depth = parseFloat(layer.dataset.depth || '0.2') || 0.2;
          gsap.to(layer, {
            x: nx * depth * 50,
            y: ny * depth * 50,
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        });
      };
      sceneEl.addEventListener('mousemove', onMove);
      cleanups.push(() => sceneEl.removeEventListener('mousemove', onMove));
    });

    // Debounced ScrollTrigger.refresh() whenever images/videos/fonts/preloader change height
    let refreshTimer = 0;
    let settledTimer = 0;
    const scheduleRefresh = () => {
      if (disposed) return;
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (!disposed) {
          ScrollTrigger.refresh();
        }
      }, 150);
    };

    const smoothContent = document.getElementById('smooth-content');
    let resizeObserver: ResizeObserver | null = null;
    if (smoothContent && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleRefresh);
      resizeObserver.observe(smoothContent);
    }

    window.addEventListener('load', scheduleRefresh);
    window.addEventListener('aurax:preloader-done', scheduleRefresh);
    document.fonts?.ready.then(scheduleRefresh);
    scheduleRefresh();
    settledTimer = window.setTimeout(() => {
      if (!disposed) {
        ScrollTrigger.refresh();
        if (window.location.hash) {
          const target = document.querySelector<HTMLElement>(window.location.hash);
          const smoother = ScrollSmoother.get();
          if (target) {
            if (smoother) {
              smoother.scrollTo(target, true);
            } else {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      }
    }, 600);

    return () => {
      disposed = true;
      window.clearTimeout(refreshTimer);
      window.clearTimeout(settledTimer);
      resizeObserver?.disconnect();
      window.removeEventListener('load', scheduleRefresh);
      window.removeEventListener('aurax:preloader-done', scheduleRefresh);
      cleanups.forEach((fn) => fn());
      hoverManager.destroyAll();
      // Revert GSAP first so SplitType nodes are untouched before SplitType.revert() restores HTML
      ctx.revert();
      splits.forEach((s) => {
        try {
          s.revert();
        } catch {
          // ignore already reverted nodes
        }
      });
      document
        .querySelectorAll('.is-splitted')
        .forEach((el) => el.classList.remove('is-splitted'));
    };
  }, [routeKey]);
}
