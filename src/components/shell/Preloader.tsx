import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const INITIAL_PATH = 'M0,1005S175,995,500,995s500,5,500,5V0H0Z';
const CURVE_PATH = 'M0 502S175 272 500 272s500 230 500 230V0H0Z';
const FLAT_PATH = 'M0 2S175 1 500 1s500 1 500 1V0H0Z';

export function Preloader() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGPathElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    const bar = barRef.current;
    const counter = counterRef.current;
    if (!wrap || !svg || !bar || !counter) return;

    const progress = { value: 0 };
    let exitTl: gsap.core.Timeline | null = null;

    const progressTween = gsap.to(progress, {
      value: 100,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        const pct = `${Math.floor(progress.value)}%`;
        counter.textContent = pct;
        bar.style.width = pct;
      },
      onComplete: () => {
        exitTl = gsap.timeline();
        exitTl
          .to(wrap.querySelector('.loading-text'), {
            letterSpacing: '15px',
            duration: 0.55,
            ease: 'power4.inOut',
          })
          .to(wrap.querySelectorAll('.loading-counter, .loader-wrap-heading'), {
            y: -100,
            autoAlpha: 0,
            duration: 0.35,
          })
          .to(svg, {
            duration: 0.35,
            attr: { d: CURVE_PATH },
            ease: 'power2.in',
          })
          .to(svg, {
            duration: 0.35,
            attr: { d: FLAT_PATH },
            ease: 'power2.out',
          })
          .to(wrap, {
            y: -1500,
            duration: 0.5,
          })
          .set(wrap, {
            zIndex: -1,
            display: 'none',
          })
          .call(() => {
            document.body.classList.add('pace-done');
            window.dispatchEvent(new Event('aurax:preloader-done'));
          })
          .from(
            '.preloader-animation',
            {
              y: 60,
              duration: 0.7,
              clearProps: 'transform',
            },
            '-=0.8'
          )
          .from(
            '.preloader-animation .preloader-inner-el',
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.7,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.8'
          );
      },
    });

    return () => {
      progressTween.kill();
      exitTl?.kill();
    };
  }, []);

  return (
    <div className="loader-wrap" ref={wrapRef}>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path id="svg" ref={svgRef} d={INITIAL_PATH}></path>
      </svg>
      <div className="loader-wrap-heading">
        <div className="loading-text">Loading</div>
        <div className="loading-bar" ref={barRef}></div>
      </div>
      <div className="loading-counter" ref={counterRef}>
        0%
      </div>
    </div>
  );
}
