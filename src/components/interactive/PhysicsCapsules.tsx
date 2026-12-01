import { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import gsap from 'gsap';
import { assetUrl } from '../../data/media';
import { SKILL_CAPSULES } from '../../data/siteContent';

/**
 * Native React + Matter.js port of assets/js/lib/throwable.js.
 * Renders the 10 draggable chamfered tool pills inside .capsule-section with
 * IntersectionObserver rain trigger (80ms stagger), mouse drag constraint,
 * top boundary lock after settling, and clean teardown on unmount.
 */
export function PhysicsCapsules() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = sceneRef.current;
    if (!container) return;

    const throwables = Array.from(
      container.querySelectorAll<HTMLElement>('[data-t-throwable-el]')
    );
    if (!throwables.length) return;

    let width = container.offsetWidth || 800;
    let height = container.offsetHeight || 400;

    const engine = Matter.Engine.create();
    engine.gravity.y = 0.8;
    const runner = Matter.Runner.create();

    const mouse = Matter.Mouse.create(container);
    const wheelHandler = (mouse as unknown as { mousewheel?: EventListener }).mousewheel;
    const mouseUpHandler = (mouse as unknown as { mouseup?: EventListener }).mouseup;
    if (wheelHandler) {
      container.removeEventListener('mousewheel', wheelHandler);
      container.removeEventListener('wheel', wheelHandler);
    }
    if (mouseUpHandler) {
      container.addEventListener('mouseleave', mouseUpHandler);
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        render: { visible: false },
      },
    });
    Matter.Composite.add(engine.world, [mouseConstraint]);

    Matter.Events.on(mouseConstraint, 'mousedown', () => {
      container.style.pointerEvents = 'auto';
    });
    Matter.Events.on(mouseConstraint, 'mouseup', () => {
      container.style.pointerEvents = '';
    });

    const boundStart = Matter.Bodies.rectangle(-250, height / 2, 500, 4 * height, {
      isStatic: true,
    });
    const boundEnd = Matter.Bodies.rectangle(width + 250, height / 2, 500, 4 * height, {
      isStatic: true,
    });
    const boundBottom = Matter.Bodies.rectangle(0, height + 250, 2 * width, 500, {
      isStatic: true,
    });
    let boundTop: Matter.Body | null = null;
    Matter.Composite.add(engine.world, [boundBottom, boundStart, boundEnd]);

    const bodies: Matter.Body[] = [];
    const setters: Array<{
      span: HTMLElement | null;
      setX: (v: number) => void;
      setY: (v: number) => void;
      body: Matter.Body;
    }> = [];

    throwables.forEach((el, index) => {
      const span = el.querySelector<HTMLElement>('span');
      const rect = el.getBoundingClientRect();
      const bw = rect.width || 110;
      const bh = rect.height || 110;
      const setX = gsap.quickSetter(el, 'x', 'px') as (v: number) => void;
      const setY = gsap.quickSetter(el, 'y', 'px') as (v: number) => void;
      const angle = gsap.utils.random(-0.2 * Math.PI, 0.2 * Math.PI);
      const startX = gsap.utils.random(bw / 2, Math.max(bw / 2 + 1, width - bw / 2));
      const startY = -bw - (index * bh + 10);

      const body = Matter.Bodies.rectangle(startX, startY, bw, bh, {
        chamfer: { radius: 0 },
        angle,
        isStatic: true,
        restitution: 0.3,
      });

      bodies.push(body);
      setters.push({ span, setX, setY, body });
      Matter.Composite.add(engine.world, [body]);
    });

    let topCreated = false;
    const timeouts: number[] = [];

    Matter.Events.on(runner, 'tick', () => {
      if (!runner.enabled) return;
      for (const item of setters) {
        if (item.span) {
          item.span.style.transform = `translate(-50%, -50%) rotate(${item.body.angle.toFixed(2)}rad)`;
        }
        item.setY(Number(item.body.position.y.toFixed(1)));
        item.setX(Number(item.body.position.x.toFixed(1)));
      }
      const lastBody = bodies[bodies.length - 1];
      if (!topCreated && lastBody && lastBody.position.y > container.offsetHeight / 2) {
        topCreated = true;
        boundTop = Matter.Bodies.rectangle(0, -250, 2 * width, 500, { isStatic: true });
        Matter.Composite.add(engine.world, [boundTop]);
      }
    });

    Matter.Runner.run(runner, engine);
    runner.enabled = false;

    const runnerObserver = new IntersectionObserver(
      ([entry]) => {
        runner.enabled = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    runnerObserver.observe(container);

    const rainObserver = new IntersectionObserver(
      ([entry], obs) => {
        if (!entry.isIntersecting) return;
        throwables.forEach((el) => {
          gsap.to(el, { opacity: 1, duration: 0.35 });
        });
        bodies.forEach((body, idx) => {
          const tid = window.setTimeout(() => {
            Matter.Body.setStatic(body, false);
          }, 80 * idx);
          timeouts.push(tid);
        });
        obs.disconnect();
      },
      { threshold: 0.05 }
    );
    rainObserver.observe(container);

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nw = container.offsetWidth;
        const nh = container.offsetHeight;
        if (!nw || !nh || (nw === width && nh === height)) return;
        width = nw;
        height = nh;
        if (boundTop) {
          Matter.Body.setVertices(
            boundTop,
            Matter.Bodies.rectangle(0, -250, 2 * width, 500, { isStatic: true }).vertices
          );
        }
        Matter.Body.setPosition(boundStart, { x: -250, y: height / 2 });
        Matter.Body.setPosition(boundEnd, { x: width + 250, y: height / 2 });
        Matter.Body.setPosition(boundBottom, { x: 0, y: height + 250 });
        bodies.forEach((b) => {
          if (b.position.y > height) Matter.Body.setPosition(b, { x: b.position.x, y: height / 2 });
          if (b.position.x > width) {
            Matter.Body.setPosition(b, { x: gsap.utils.random(60, Math.max(80, width - 60)), y: b.position.y });
          }
        });
      }, 250);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(resizeTimer);
      timeouts.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('resize', onResize);
      if (mouseUpHandler) {
        container.removeEventListener('mouseleave', mouseUpHandler);
      }
      runnerObserver.disconnect();
      rainObserver.disconnect();
      runner.enabled = false;
      Matter.Runner.stop(runner);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  return (
    <div className="capsule-section">
      <div className="container">
        <div className="capsule-wrapper" data-t-throwable-scene="true" ref={sceneRef}>
          <div className="capsule-list">
            {SKILL_CAPSULES.map((cap) => (
              <p className="capsule-item" data-t-throwable-el="" key={cap.alt}>
                <span>
                  <img src={assetUrl(cap.src)} alt={cap.alt} />
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
