import { Link } from 'react-router-dom';
import { assetUrl } from '../../../shared/utils/media';
import { ROUTES } from '../../../shared/utils/navigation';
import { InfiniteTextScroller } from '../../../shared/components/InfiniteTextScroller';
import { NewsletterForm } from '../../../shared/components/NewsletterForm';
import { DESIGN_STUDIO_DATA } from '../data';
import { ImageTrailLayer } from './ImageTrailLayer';

const CURRENT_YEAR = new Date().getFullYear();

export function HeroSection() {
  const { hero } = DESIGN_STUDIO_DATA;
  return (
    <section className="design-studio-hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span>{hero.line1}</span> <br />
            <span>{hero.line2}</span>
          </h1>
          <p className="hero-desc">
            Our versatile team is built of designers, <br />
            developers and digital marketers who <br />
            all bring unique experience.
          </p>
          <p className="hero-desc-2">
            <span>Award winning</span> digital agency, <br />
            working based in Germany
          </p>
        </div>
        <img className="hero-img shape-rotate" src={assetUrl(hero.crystalImage)} alt="" />
        <div className="hero-shape style-2">
          <span data-speed="1.15"></span>
          <span></span>
        </div>
        <ul className="hero-social horizontal">
          <li>Follow Us:</li>
          {hero.socials.map((label) => (
            <li key={label}>
              <a href="#" onClick={(e) => e.preventDefault()}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ImageTrailLayer />
    </section>
  );
}

export function AboutSection() {
  const { about } = DESIGN_STUDIO_DATA;
  return (
    <section className="design-studio-about padding">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="about-content">
              <div className="section-heading mb-50">
                <h2
                  className="text-anim-effect"
                  data-split="line"
                  data-effect="blur-effect"
                  data-duration="2.5"
                >
                  {about.heading}
                </h2>
              </div>
              <div className="about-desc">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <Link
                  to={ROUTES.aboutUs}
                  className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
                >
                  {about.ctaLabel} <i className="fa-regular fa-arrow-up-right"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="about-right-wrap">
              <img
                className="about-img-left"
                src={assetUrl(about.leftImage)}
                alt="img"
                data-speed="0.9"
              />
              <img src={assetUrl(about.rightImage)} alt="img" data-speed="0.9" />
              <div className="about-info">
                <h2>
                  {about.statNumber} <span>{about.statSuffix}</span>
                </h2>
                <p>{about.statDescription}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BannerImageSection() {
  return (
    <div className="section-image">
      <div className="container dl-parallax overflow-hidden">
        <img src={assetUrl(DESIGN_STUDIO_DATA.bannerImage)} alt="img" data-speed="0.6" />
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section className="design-studio-service padding">
      <div className="container">
        <div className="row mb-50">
          <div className="col-lg-10 offset-lg-1">
            <div className="section-heading mb-100">
              <h2
                className="text-anim-effect"
                data-split="line"
                data-effect="blur-effect"
                data-duration="1.5"
              >
                We design meaningful <br />
                digital experiences!
              </h2>
            </div>
            <ul className="studio-service-items">
              {DESIGN_STUDIO_DATA.services.map((svc) => (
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
                    <Link
                      to={ROUTES.brandingServices}
                      className="read-more"
                      aria-label={svc.title}
                    >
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
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectMarqueeSection() {
  const marqueeSet = [
    ...DESIGN_STUDIO_DATA.marqueeImages,
    ...DESIGN_STUDIO_DATA.marqueeImages,
  ];
  return (
    <section className="scrolling-project-section">
      <div className="container">
        <div className="section-heading big-heading text-center mb-60">
          <h2
            className="text-anim-effect"
            data-split="line"
            data-effect="blur-effect"
            data-duration="1.5"
          >
            {DESIGN_STUDIO_DATA.marqueeHeading}
          </h2>
        </div>
      </div>

      <div className="dl-marquee-wrap" data-direction="left" data-hover="pause">
        <div className="dl-marquee-inner marquee__toleft">
          {marqueeSet.map((src, idx) => (
            <div className="dl-marquee-item" key={`left-${idx}`}>
              <Link
                to={ROUTES.personalPortfolio}
                data-cursor="View"
                data-cursor-color="#ffffff"
              >
                <img src={assetUrl(src)} alt="img" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div
        className="dl-marquee-wrap dl-marquee-right"
        data-direction="right"
        data-hover="pause"
        data-position="top"
      >
        <div className="dl-marquee-inner marquee__toright">
          {marqueeSet.map((src, idx) => (
            <div className="dl-marquee-item" key={`right-${idx}`}>
              <Link
                to={ROUTES.personalPortfolio}
                data-cursor="View"
                data-cursor-color="#ffffff"
              >
                <img src={assetUrl(src)} alt="img" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ZoomSection() {
  return (
    <section className="zoom-in-section-effect">
      <h2 className="section-zoom-text" data-effect="blur">
        {DESIGN_STUDIO_DATA.zoomText}
      </h2>
    </section>
  );
}

export function TeamSection() {
  const { team } = DESIGN_STUDIO_DATA;
  return (
    <section className="design-studio-team bg-dark padding-bottom no-scroll-gap">
      <div className="container">
        <div className="row mb-50">
          <div className="col-lg-4">
            <div className="section-heading white">
              <h3 className="sub-heading color">{team.subHeading}</h3>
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
                {team.heading}
              </h2>
              <p className="ml-200" data-animate="" data-delay="0.3">
                Our main digital process begins with <br />
                comprehensive analysis of your brand <br /> and creative market.
              </p>
            </div>
          </div>
        </div>
        <div className="row gy-lg-0 gy-4">
          {team.members.map((member) => (
            <div
              className="col-lg-3 col-md-6"
              data-animate=""
              data-delay={member.delay}
              key={member.name}
            >
              <div className="team-item">
                <div className="team-thumb dl-img-hover">
                  <img src={assetUrl(member.image)} alt="img" />
                  {member.overlayText && <h2 className="team-thumb-text">{member.overlayText}</h2>}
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

export function AwardsSection() {
  return (
    <section className="design-studio-awards bg-dark padding-bottom no-scroll-gap">
      <InfiniteTextScroller
        text={DESIGN_STUDIO_DATA.awardsScrollerText}
        dark
        wrapClass="mb-80"
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <ul className="awards-wrap">
              {DESIGN_STUDIO_DATA.awards.map((award) => (
                <li
                  key={award.org}
                  className="award-list hover-reveal-item"
                  data-animate=""
                  data-delay={award.delay}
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

export function SponsorMarqueeSection() {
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
              {DESIGN_STUDIO_DATA.sponsors.map((src) => (
                <li key={src}>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <img src={assetUrl(src)} alt="sponsor" />
                  </a>
                </li>
              ))}
              {DESIGN_STUDIO_DATA.sponsors.map((src) => (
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

export function BlogSection() {
  const { blog } = DESIGN_STUDIO_DATA;
  return (
    <section className="blog-section padding">
      <div className="container">
        <div className="row mb-50">
          <div className="col-lg-4">
            <h3 className="sub-heading">{blog.subHeading}</h3>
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
        <div className="row grid-layout">
          {blog.posts.map((post) => (
            <div
              className="col-lg-4 col-md-6 padding-15"
              data-animate=""
              data-delay={post.delay}
              key={post.title}
            >
              <div className={`post-card ${post.cardSizeClass}`}>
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

export function CtaSection() {
  return (
    <section className="design-studio-cta">
      <div className="container">
        <div className="cta-content">
          <h2 data-animate="" data-delay="0.2">
            Ready to start <br />
            your brand!
          </h2>
          <Link
            to={`${ROUTES.personalPortfolio}#contact`}
            className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
            data-animate=""
            data-delay="0.3"
          >
            {DESIGN_STUDIO_DATA.cta.buttonLabel} <i className="fa-regular fa-arrow-up-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function DesignStudioFooter() {
  const { footer } = DESIGN_STUDIO_DATA;
  return (
    <footer className="footer-section outside-spacing footer-white bg-grey">
      <div className="container">
        <div className="row footer-area gx-0 gx-md-5 gy-5 gy-md-0">
          <div className="col-lg-3 col-md-6" data-animate="" data-delay="0.2">
            <div className="footer-widget about-widget">
              <Link to={ROUTES.personalPortfolio} className="footer-logo mb-20">
                <img src={assetUrl(footer.logoDark)} alt="logo" />
              </Link>
              <p>{footer.aboutText}</p>
              <ul className="social-share">
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <i className="fa-brands fa-facebook"></i>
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
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-animate="" data-delay="0.3">
            <div className="footer-widget ml-80">
              <h3>Support</h3>
              <ul className="footer-list">
                <li>
                  <Link to={ROUTES.brandingAgency}>Help center</Link>
                </li>
                <li>
                  <Link to={ROUTES.brandingAgency}>Privacy policy</Link>
                </li>
                <li>
                  <Link to={ROUTES.brandingServices}>Services</Link>
                </li>
                <li>
                  <Link to={ROUTES.aboutUs}>Community</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-animate="" data-delay="0.4">
            <div className="footer-widget">
              <h3>Information</h3>
              <ul className="footer-list">
                <li>
                  <p>{footer.address}</p>
                </li>
                <li className="phone">
                  <a href={footer.phoneHref}>{footer.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${footer.email}`}>{footer.email}</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6" data-animate="" data-delay="0.5">
            <div className="footer-widget">
              <h3>Subscribe Newslatters</h3>
              <NewsletterForm />
              <p>Subscribe us and get all the benifits from today.</p>
            </div>
          </div>
        </div>
        <div className="copyright-area">
          © <span id="currentYear">{CURRENT_YEAR}</span> Aurax, All Rights Reserved. Design By{' '}
          <a
            href="https://themeforest.net/user/themeeaster/portfolio"
            target="_blank"
            rel="noreferrer"
          >
            ThemeEaster
          </a>
        </div>
      </div>
    </footer>
  );
}
