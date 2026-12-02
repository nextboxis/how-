import { useEffect, useRef } from 'react';
import Swiper from 'swiper';
import { Autoplay, Pagination } from 'swiper/modules';
import type { TestimonialItem } from '../types/content';

export function SwiperTestimonials({
  variant,
  items,
  headingLine1,
  headingLine2,
  subtitle,
}: {
  variant: 'dark-3d' | 'light-grid' | 'light-rotate';
  items: TestimonialItem[];
  headingLine1: string;
  headingLine2: string;
  subtitle?: string;
}) {
  const swiperElRef = useRef<HTMLDivElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swiperElRef.current;
    const pagEl = paginationRef.current;
    if (!el || !pagEl) return;

    const isRotate = variant === 'light-rotate';
    const swiper = new Swiper(el, {
      modules: [Autoplay, Pagination],
      slidesPerView: 4,
      spaceBetween: isRotate ? 0 : 30,
      slidesPerGroup: 1,
      loop: true,
      autoplay: { delay: 3500, disableOnInteraction: false },
      speed: 1500,
      pagination: {
        el: pagEl,
        clickable: true,
      },
      breakpoints: {
        320: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 25 },
        767: { slidesPerView: 2, slidesPerGroup: 1, spaceBetween: 30 },
        1024: { slidesPerView: 4, slidesPerGroup: 1, spaceBetween: isRotate ? 0 : 30 },
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, [variant]);

  if (variant === 'light-rotate') {
    return (
      <section className="testimonial-section padding-top">
        <div className="container">
          <div className="section-heading text-center mb-100">
            <h2
              className="text-anim-effect"
              data-split="line"
              data-effect="blur-effect"
              data-duration="1.5"
            >
              {headingLine1} <br />
              {headingLine2}
            </h2>
          </div>
        </div>
        <div
          className="testimonial-carousel-2 rotate-layout swiper"
          data-animate=""
          data-delay="0.2"
          ref={swiperElRef}
        >
          <div className="swiper-wrapper">
            {items.map((item, idx) => (
              <div className="swiper-slide" key={`${item.author}-${idx}`}>
                <div className={`testimonial-card${idx % 2 === 0 ? ' dark' : ''}`}>
                  <ul className="ratings">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <li key={sIdx}>
                        <i className="fa-notdog fa-solid fa-star"></i>
                      </li>
                    ))}
                    <li className="rating-info">{item.ratingInfo}</li>
                  </ul>
                  <p>{item.quote}</p>
                  <ul className="testimonial-meta">
                    <li>{item.author}</li>
                    <li className="position">{item.role}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-pagination" ref={paginationRef}></div>
        </div>
      </section>
    );
  }

  const isDark = variant === 'dark-3d';

  return (
    <section
      className={`testimonial-section${isDark ? ' bg-dark padding-bottom no-scroll-gap' : ' padding'}`}
    >
      <div className="container">
        {isDark ? (
          <div className="section-heading-wrap mb-80">
            <div className="section-heading white">
              <h2
                className="text-anim-effect"
                data-split="line"
                data-effect="blur-effect"
                data-duration="2"
              >
                {headingLine1} <br />
                {headingLine2}
              </h2>
            </div>
            {subtitle && <p className="text-white">{subtitle}</p>}
          </div>
        ) : (
          <div className="section-heading text-center mb-60">
            <h2
              className="text-anim-effect"
              data-split="line"
              data-effect="blur-effect"
              data-duration="1.5"
            >
              {headingLine1} <br />
              {headingLine2}
            </h2>
          </div>
        )}

        <div
          className={`testimonial-carousel-3 swiper${isDark ? '' : ' overflow-hidden'}`}
          ref={swiperElRef}
        >
          <div className="swiper-wrapper">
            {items.map((item, idx) => (
              <div className="swiper-slide" key={`${item.author}-${idx}`}>
                <div className={`testimonial-card${isDark ? ' dark-3d' : ''}`}>
                  <ul className="ratings">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <li key={sIdx}>
                        <i className={isDark ? 'fa-solid fa-star' : 'fa-notdog fa-solid fa-star'}></i>
                      </li>
                    ))}
                    <li className="rating-info">{item.ratingInfo}</li>
                  </ul>
                  <p>{item.quote}</p>
                  <ul className="testimonial-meta">
                    <li>{item.author}</li>
                    <li className="position">{item.role}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div
            className={`carousel-pagination${isDark ? ' white' : ''}`}
            ref={paginationRef}
          ></div>
        </div>
      </div>
    </section>
  );
}
