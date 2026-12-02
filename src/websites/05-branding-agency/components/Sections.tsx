import { Link } from 'react-router-dom';
import { assetUrl } from '../../../shared/utils/media';
import { ROUTES } from '../../../shared/utils/navigation';
import { InfiniteTextScroller } from '../../../shared/components/InfiniteTextScroller';
import { BRANDING_AGENCY_DATA } from '../data';

const CURRENT_YEAR = new Date().getFullYear();

export function HeroSection() {
  const { hero } = BRANDING_AGENCY_DATA;
  return (
    <section className="branding-agency-hero preloader-animation">
      <div className="container preloader-inner-el">
        <div className="hero-content">
          <h1 className="hero-title">
            <span>{hero.line1}</span> <br />
            <span>{hero.line2}</span> <br />
            <span>{hero.line3}</span>
          </h1>
          <p className="hero-desc">
            Our versatile team is built of designers, <br />
            developers and digital marketers who <br />
            all bring unique experience.
          </p>
          <img src={assetUrl(hero.starImage)} alt="img" />
        </div>
        <div className="hero-shape style-3">
          <span data-speed="0.9"></span>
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
    </section>
  );
}

export function VideoSection() {
  return (
    <div className="video-section">
      <video
        className="video-wrap"
        src={assetUrl(BRANDING_AGENCY_DATA.videoSrc)}
        loop
        muted
        autoPlay
        playsInline
      ></video>
    </div>
  );
}

export function AgencyAboutSection() {
  const { agencyAbout } = BRANDING_AGENCY_DATA;
  return (
    <section className="digital-agency-about padding">
      <img
        className="about-shape"
        data-speed="0.7"
        src={assetUrl(agencyAbout.shapeImage)}
        alt="img"
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="section-heading">
              <h3 className="sub-heading">{agencyAbout.subHeading}</h3>
              <h2
                className="section-heading text-anim-effect"
                data-split="line"
                data-effect="effect-3d"
                data-duration="1.5"
              >
                {agencyAbout.heading}
              </h2>
            </div>
            <ul className="client-list">
              {agencyAbout.avatars.map((src) => (
                <li key={src}>
                  <img src={assetUrl(src)} alt="thumb" />
                </li>
              ))}
              <li>
                We have more then 15k <br />
                clients worldwide
              </li>
            </ul>
          </div>
          <div className="col-lg-4">
            <div className="about-content">
              <p>{agencyAbout.description}</p>
              <Link to={ROUTES.aboutUs} className="circle-btn fill btn-bg-move-effect">
                {agencyAbout.ctaLabel} <i className="fa-regular fa-arrow-up-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceBlocksSection() {
  return (
    <section className="branding-agency-service padding-bottom">
      <InfiniteTextScroller text={BRANDING_AGENCY_DATA.servicesScrollerText} wrapClass="mb-100" />
      <div className="container">
        {BRANDING_AGENCY_DATA.serviceBlocks.map((item) => (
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

export function PortfolioSection() {
  const { portfolio } = BRANDING_AGENCY_DATA;
  return (
    <section className="branding-agency-portfolio padding">
      <div className="container">
        <div className="row mb-80">
          <div className="col-lg-4">
            <h3 className="sub-heading">{portfolio.subHeading}</h3>
          </div>
          <div className="col-lg-8">
            <div className="section-heading mb-20">
              <h2
                className="text-anim-effect"
                data-split="line"
                data-effect="blur-effect"
                data-duration="1.5"
              >
                {portfolio.heading}
              </h2>
            </div>
            <Link to={ROUTES.personalPortfolio} className="underline-btn">
              {portfolio.ctaLabel} <i className="fa-regular fa-arrow-up-right"></i>
            </Link>
          </div>
        </div>
        <div className="row g-5">
          {portfolio.works.map((work) => (
            <div
              className={work.colClass || 'col-lg-6'}
              data-animate=""
              data-delay={work.delay || '0.2'}
              key={work.title}
            >
              <div className="portfolio-item">
                <Link
                  to={ROUTES.personalPortfolio}
                  className={`portfolio-thumb dl-parallax${
                    work.thumbClass ? ` ${work.thumbClass}` : ''
                  }`}
                  data-cursor="View"
                  data-cursor-color="#ffffff"
                >
                  <img src={assetUrl(work.image)} data-speed="0.8" alt="img" />
                </Link>
                <div className="portfolio-content">
                  <Link to={ROUTES.personalPortfolio} className="portfolio-title">
                    {work.title}
                  </Link>
                  <Link to={ROUTES.personalPortfolio} className="portfolio-category">
                    {work.category} <span className="date">{work.year}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatementSection() {
  const { statement } = BRANDING_AGENCY_DATA;
  return (
    <section className="branding-agency-content relative">
      <div className="container">
        <div
          className="bg-glow"
          style={{ backgroundImage: `url("${assetUrl(statement.glowImage)}")` }}
        ></div>
        <div className="row mb-80">
          <div className="col-lg-8 offset-lg-2">
            <div className="section-heading medium-heading mb-50">
              <h2
                className="text-anim-effect"
                data-split="line"
                data-effect="blur-effect"
                data-duration="1.5"
              >
                {statement.heading}
              </h2>
            </div>
            <div className="btn-group">
              <Link to={ROUTES.aboutUs} className="default-btn">
                {statement.primaryCta}
              </Link>
              <Link to={`${ROUTES.personalPortfolio}#contact`} className="underline-btn">
                {statement.secondaryCta} <i className="fa-regular fa-arrow-up-right"></i>
              </Link>
            </div>
          </div>
        </div>
        <div className="parallax-view full-bleed">
          <img src={assetUrl(statement.fullBleedImage)} alt="image" data-speed="0.8" />
        </div>
      </div>
    </section>
  );
}

export function AwardsSection() {
  return (
    <section className="design-studio-awards bg-dark padding no-scroll-gap">
      <InfiniteTextScroller
        text={BRANDING_AGENCY_DATA.awardsScrollerText}
        dark
        wrapClass="mb-80"
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <ul className="awards-wrap">
              {BRANDING_AGENCY_DATA.awards.map((award) => (
                <li key={award.org} className="award-list hover-reveal-item">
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

export function BlogSection() {
  const { blog } = BRANDING_AGENCY_DATA;
  return (
    <section className="blog-section padding">
      <div className="container">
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
              {blog.intro}
            </p>
          </div>
          <div className="col-lg-3 text-start text-lg-end">
            <Link
              to={ROUTES.brandingServices}
              className="underline-btn"
              data-animate=""
              data-delay="0.3"
            >
              {blog.ctaLabel} <i className="fa-regular fa-arrow-up-right"></i>
            </Link>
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
              <div className="post-card">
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
    <section className="branding-agency-cta padding-bottom">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <div className="cta-content">
              <h2
                className="text-anim-effect"
                data-split="line"
                data-effect="blur-effect"
                data-duration="2"
              >
                Elevate your <br />
                <span>branding!</span>
              </h2>
            </div>
          </div>
          <div className="col-lg-4 text-center">
            <Link
              to={`${ROUTES.personalPortfolio}#contact`}
              className="circle-btn fill btn-bg-move-effect"
              data-animate=""
              data-delay="0.3"
            >
              Get in <br />
              touch <i className="fa-regular fa-arrow-up-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrandingAgencyFooter() {
  return (
    <footer className="branding-agency-footer footer-white bg-grey">
      <div className="container">
        <div className="row footer-area align-items-center">
          <div className="col-lg-6" data-animate="" data-delay="0.2">
            <div className="footer-widget">
              <Link to={ROUTES.personalPortfolio} className="footer-logo">
                <img src={assetUrl(BRANDING_AGENCY_DATA.footer.logoDark)} alt="logo" />
              </Link>
            </div>
          </div>
          <div className="col-lg-6 text-end" data-animate="" data-delay="0.3">
            <div className="footer-widget">
              <ul className="footer-list horizontal">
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
