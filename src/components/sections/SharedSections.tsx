import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Swiper from 'swiper';
import { Autoplay, Pagination } from 'swiper/modules';
import { assetUrl } from '../../data/media';
import { ROUTES } from '../../data/navigation';
import {
  AWARDS_LIST,
  BLOG_POSTS,
  BRANDING_SERVICE_BLOCKS,
  HOVER_SERVICES,
  SPONSORS,
  TEAM_MEMBERS,
  type TestimonialItem,
} from '../../data/siteContent';

/** Infinite horizontal scroller (.dl-scroller) with declarative child duplication */
export function InfiniteTextScroller({
  text,
  dark = false,
  wrapClass = 'mb-80',
}: {
  text: string;
  dark?: boolean;
  wrapClass?: string;
}) {
  return (
    <div className={`dl-scroller-wrap ${wrapClass}`}>
      <div
        className="dl-scroller is-hover-pause"
        data-speed="slow"
        data-direction="left"
        data-animated="true"
      >
        <ul className={`dl-scroller__inner outline${dark ? ' dark' : ''}`}>
          <li>{text}</li>
          <li aria-hidden="true">{text}</li>
        </ul>
      </div>
    </div>
  );
}

/** Shared 4-row hover-reveal service list (Personal Portfolio & Design Studio) */
export function HoverServiceList() {
  return (
    <ul className="studio-service-items">
      {HOVER_SERVICES.map((svc) => (
        <li className="hover-reveal-item" key={svc.count}>
          <div className="studio-service-inner">
            <span className="service-count">{svc.count}</span>
            <h3 className="service-title">
              <Link to={ROUTES.brandingServices}>{svc.title}</Link>
            </h3>
            <div className="service-info">
              <p>{svc.description}</p>
              <ul className="service-features">
                {svc.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
            <Link to={ROUTES.brandingServices} className="read-more" aria-label={svc.title}>
              <i className="fa-regular fa-arrow-up-right"></i>
            </Link>
          </div>
          <div
            className="dl-hover-reveal-img"
            style={{ backgroundImage: `url("${assetUrl(svc.revealImage)}")` }}
          ></div>
        </li>
      ))}
    </ul>
  );
}

/** Shared /01-/03 stacking pinned service blocks (Branding Services & Branding Agency) */
export function BrandingServiceBlocks({ paddingBottom = false }: { paddingBottom?: boolean }) {
  return (
    <section className={`branding-agency-service${paddingBottom ? ' padding-bottom' : ''}`}>
      <InfiniteTextScroller text="Recognition That Drives Our Passion" wrapClass="mb-100" />
      <div className="container">
        {BRANDING_SERVICE_BLOCKS.map((item) => (
          <div
            key={item.count}
            className={`branding-service-item${item.variantClass ? ` ${item.variantClass}` : ''} dl-panel-pin`}
            data-pin="true"
            data-start="top 10%"
            data-end="bottom 90%"
            data-end-trigger=".branding-agency-service"
          >
            <div className="branding-service-wrap">
              <div className="branding-service-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <h2 className="count">{item.count}</h2>
            </div>
            <div className="service-thumb-wrap">
              <div className="service-thumb">
                <img src={assetUrl(item.image)} alt="img" />
              </div>
              <div className="service-meta-inner">
                <ul className="service-meta">
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Link to={ROUTES.brandingServices}>{tag}</Link>
                    </li>
                  ))}
                </ul>
                <Link to={ROUTES.brandingServices} className="underline-btn white">
                  View Service <i className="fa-regular fa-arrow-up-right"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Shared Digital Agency About block (About Us & Branding Agency) */
export function DigitalAgencyAbout({ elasticCta = true }: { elasticCta?: boolean }) {
  return (
    <section className="digital-agency-about padding">
      <img
        className="about-shape"
        data-speed="0.7"
        src={assetUrl('assets/img/abstract-shape-1.png')}
        alt="img"
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="section-heading">
              <h3 className="sub-heading">About our agency</h3>
              <h2
                className="section-heading text-anim-effect"
                data-split="line"
                data-effect="effect-3d"
                data-duration="1.5"
              >
                We provide brilliant idea to grow the startup — agency with your sharp brand.
              </h2>
            </div>
            <ul className="client-list">
              <li>
                <img src={assetUrl('assets/img/comment-1.webp')} alt="thumb" />
              </li>
              <li>
                <img src={assetUrl('assets/img/comment-2.webp')} alt="thumb" />
              </li>
              <li>
                <img src={assetUrl('assets/img/comment-3.webp')} alt="thumb" />
              </li>
              <li>
                <img src={assetUrl('assets/img/comment-4.webp')} alt="thumb" />
              </li>
              <li>
                We have more then 15k <br />
                clients worldwide
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <div className="about-content">
              <p>
                Transforming your digital presence with comprehensive marketing solutions. Our
                experts combines innovative strategies with advanced technology.
              </p>
              <Link
                to={ROUTES.aboutUs}
                className={`circle-btn fill btn-bg-move-effect${
                  elasticCta ? ' btn-elastic-effect' : ''
                }`}
              >
                Explore More <i className="fa-regular fa-arrow-up-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shared dark awards marquee + hover-reveal list */
export function AwardsSection({
  paddingClass = 'padding-bottom',
  animateRows = true,
}: {
  paddingClass?: 'padding' | 'padding-bottom';
  animateRows?: boolean;
}) {
  return (
    <section className={`design-studio-awards bg-dark ${paddingClass} no-scroll-gap`}>
      <InfiniteTextScroller text="Awards That Reflect Our Dedication" dark wrapClass="mb-80" />
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <ul className="awards-wrap">
              {AWARDS_LIST.map((award) => (
                <li
                  key={award.org}
                  className="award-list hover-reveal-item"
                  {...(animateRows ? { 'data-animate': '', 'data-delay': award.delay } : {})}
                >
                  <div className="award-content">
                    <h3>{award.org}</h3>
                    <h4>
                      {award.title}
                      <span className="year">{award.year}</span>
                    </h4>
                  </div>
                  <div
                    className="dl-hover-reveal-img"
                    style={{ backgroundImage: `url("${assetUrl(award.icon)}")` }}
                  ></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shared Zoom-In Pinned Dark Transition Section (Personal Portfolio & Design Studio) */
export function ZoomTransitionSection() {
  return (
    <section className="zoom-in-section-effect">
      <h2 className="section-zoom-text" data-effect="blur">
        Driven by unique thinking, we deliver creative, high-quality solutions that simplify
        complexity...
      </h2>
    </section>
  );
}

/** Shared Swiper Testimonial Carousel covering all 3 AuraX page layouts */
export function TestimonialSection({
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

/** Shared 6-logo partner marquee (About Us & Design Studio) */
export function SponsorMarquee() {
  return (
    <div className="sponsor-section">
      <div className="container">
        <div className="dl-scroller-wrap">
          <div
            className="dl-scroller is-hover-pause"
            data-speed="slow"
            data-direction="left"
            data-animated="true"
          >
            <ul className="dl-scroller__inner">
              {SPONSORS.map((src) => (
                <li key={src}>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <img src={assetUrl(src)} alt="sponsor" />
                  </a>
                </li>
              ))}
              {SPONSORS.map((src) => (
                <li key={`${src}-dup`} aria-hidden="true">
                  <a href="#" onClick={(e) => e.preventDefault()} tabIndex={-1}>
                    <img src={assetUrl(src)} alt="sponsor" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shared Team Grid (Light marketing-agency-team on About Us, Dark design-studio-team on Design Studio) */
export function TeamGridSection({ variant }: { variant: 'light' | 'dark' }) {
  if (variant === 'dark') {
    return (
      <section className="design-studio-team bg-dark padding-bottom no-scroll-gap">
        <div className="container">
          <div className="row mb-50">
            <div className="col-lg-4">
              <div className="section-heading white">
                <h3 className="sub-heading color">Our creative team</h3>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="section-heading white">
                <h2
                  className="text-anim-effect"
                  data-split="line"
                  data-effect="effect-3d"
                  data-duration="1.5"
                >
                  Meet our dedicated team behind every masterpiece!
                </h2>
                <p className="ml-200" data-animate="" data-delay="0.3">
                  Our main digital process begins with <br />
                  comprehensive analysis of your brand <br /> and creative market.
                </p>
              </div>
            </div>
          </div>
          <div className="row gy-lg-0 gy-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                className="col-lg-3 col-md-6"
                data-animate=""
                data-delay={member.delay}
                key={member.name}
              >
                <div className="team-item">
                  <div className="team-thumb dl-img-hover">
                    <img src={assetUrl(member.image)} alt="img" />
                    <h2 className="team-thumb-text">{member.overlayText}</h2>
                    <ul className="team-social">
                      <li>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                          <i className="fa-brands fa-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                          <i className="fa-brands fa-x-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                          <i className="fa-brands fa-instagram"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" onClick={(e) => e.preventDefault()}>
                          <i className="fa-brands fa-linkedin-in"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="team-content light-text">
                    <h3>
                      <Link to={ROUTES.aboutUs}>{member.name}</Link>
                    </h3>
                    <h4>{member.role}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="marketing-agency-team padding-bottom">
      <div className="container">
        <div className="section-heading section-heading-wrap mb-80 ml-100">
          <h2
            className="text-anim-effect"
            data-split="line"
            data-effect="blur-effect"
            data-duration="1.5"
          >
            Meet our dedicated <br />
            team behind every <br />
            masterpiece!
          </h2>
          <Link to={`${ROUTES.personalPortfolio}#contact`} className="default-btn">
            Join our team
          </Link>
        </div>
        <div className="row gy-lg-0 gy-4">
          {TEAM_MEMBERS.map((member) => (
            <div
              className="col-lg-3 col-md-6"
              data-animate=""
              data-delay={member.delay}
              key={member.name}
            >
              <div className="team-item" {...(member.speed ? { 'data-speed': member.speed } : {})}>
                <div className="team-thumb dl-img-hover">
                  <img src={assetUrl(member.image)} alt="img" />
                  <ul className="team-social">
                    <li>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-brands fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-brands fa-x-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-brands fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        <i className="fa-brands fa-linkedin-in"></i>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="team-content">
                  <h3>
                    <Link to={ROUTES.aboutUs}>{member.name}</Link>
                  </h3>
                  <h4>{member.role}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Shared Blog Grid Section */
export function BlogSection({
  paddingClass = 'padding',
  headerVariant = 'three-col',
  useSizedCards = true,
}: {
  paddingClass?: 'padding' | 'padding-bottom';
  headerVariant?: 'three-col' | 'studio';
  useSizedCards?: boolean;
}) {
  return (
    <section className={`blog-section ${paddingClass}`}>
      <div className="container">
        {headerVariant === 'studio' ? (
          <div className="row mb-50">
            <div className="col-lg-4">
              <h3 className="sub-heading">Recent insights</h3>
            </div>
            <div className="col-lg-8">
              <div className="section-heading">
                <h2
                  className="text-anim-effect"
                  data-split="line"
                  data-effect="blur-effect"
                  data-duration="1.5"
                >
                  Perspectives that inspire <br />
                  better design!
                </h2>
                <p className="ml-200" data-animate="" data-delay="0.3">
                  Our main digital process begins with <br />
                  comprehensive analysis of your brand <br /> and creative market.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="row align-items-center mb-60">
            <div className="col-lg-6">
              <div className="section-heading mb-4 mb-lg-0">
                <h2
                  className="text-anim-effect"
                  data-split="line"
                  data-effect="blur-effect"
                  data-duration="1.5"
                >
                  Recent thoughts <br />
                  and insights!
                </h2>
              </div>
            </div>
            <div className="col-lg-3">
              <p data-animate="" data-delay="0.2">
                Our main digital process begins with comprehensive analysis of your brand and
                creative market.
              </p>
            </div>
            <div className="col-lg-3 text-start text-lg-end">
              <Link
                to={ROUTES.brandingServices}
                className="underline-btn"
                data-animate=""
                data-delay="0.3"
              >
                View all articles <i className="fa-regular fa-arrow-up-right"></i>
              </Link>
            </div>
          </div>
        )}

        <div className="row grid-layout">
          {BLOG_POSTS.map((post) => (
            <div
              className="col-lg-4 col-md-6 padding-15"
              data-animate=""
              data-delay={post.delay}
              key={post.title}
            >
              <div
                className={`post-card${
                  useSizedCards && post.cardSizeClass ? ` ${post.cardSizeClass}` : ''
                }`}
              >
                <div className="post-thumb dl-img-hover">
                  <img src={assetUrl(post.image)} alt="post" />
                  <Link to={ROUTES.brandingServices} className="post-category">
                    {post.category}
                  </Link>
                </div>
                <div className="post-content-wrap">
                  <ul className="post-meta">
                    <li>
                      <Link to={ROUTES.brandingServices}>{post.author}</Link>
                    </li>
                    <li className="sep"></li>
                    <li className="date">
                      <Link to={ROUTES.brandingServices}>{post.date}</Link>
                    </li>
                  </ul>
                  <div className="post-content">
                    <h3>
                      <Link to={ROUTES.brandingServices}>{post.title}</Link>
                    </h3>
                    <div className="post-footer">
                      <Link to={ROUTES.brandingServices} className="underline-btn">
                        Read More <i className="fa-regular fa-arrow-up-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
