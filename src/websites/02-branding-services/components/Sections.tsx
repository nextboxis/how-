import { Link } from 'react-router-dom';
import { assetUrl } from '../../../shared/utils/media';
import { ROUTES } from '../../../shared/utils/navigation';
import { InfiniteTextScroller } from '../../../shared/components/InfiniteTextScroller';
import { NewsletterForm } from '../../../shared/components/NewsletterForm';
import { BRANDING_SERVICES_DATA } from '../data';

const CURRENT_YEAR = new Date().getFullYear();

export function PageHeaderSection() {
  const { header } = BRANDING_SERVICES_DATA;
  return (
    <section className="page-header preloader-animation">
      <div className="container">
        <div className="page-header-info preloader-inner-el">
          <div className="page-header-content">
            <h4>{header.eyebrow}</h4>
            <h2>
              We provide smart <br />
              data solutions.
            </h2>
          </div>
          <div className="page-header-content">
            <p>
              Our versatile team is built of designers, <br />
              developers and digital marketers who all <br />
              bring unique experience.
            </p>
          </div>
          <img
            className="page-header-arrow d-none d-lg-block"
            src={assetUrl(header.arrowImage)}
            alt="arrow"
          />
        </div>
      </div>
      <div className="animated-dots">
        <span className="dot dot-left-right"></span>
        <span className="dot dot-up-down"></span>
        <span className="dot dot-up-down"></span>
        <span className="dot dot-rotate-center"></span>
        <span className="dot dot-left-right"></span>
        <span className="dot dot-rotate-center"></span>
      </div>
    </section>
  );
}

export function ServiceBlocksSection() {
  return (
    <section className="branding-agency-service">
      <InfiniteTextScroller text={BRANDING_SERVICES_DATA.scrollerText} wrapClass="mb-100" />
      <div className="container">
        {BRANDING_SERVICES_DATA.serviceBlocks.map((item) => (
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

export function BlogSection() {
  const { blog } = BRANDING_SERVICES_DATA;
  return (
    <section className="blog-section padding-bottom">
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

export function ServicesFooter() {
  const { footer } = BRANDING_SERVICES_DATA;
  return (
    <footer className="footer-section marketing-agency-footer outside-spacing bg-dark">
      <div className="container">
        <div className="row footer-area gx-0 gx-md-5 gy-5 gy-lg-0">
          <div className="col-lg-4 col-md-6 sm-padding" data-animate="" data-delay="0.2">
            <div className="footer-widget">
              <h2 className="footer-info-text">
                Build &amp; transform digital <span>presence</span>
              </h2>
              <NewsletterForm />
              <p>
                Subscribe us and get all the <br />
                benifits from today.
              </p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 sm-padding" data-animate="" data-delay="0.3">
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
          <div className="col-lg-2 col-md-6 sm-padding" data-animate="" data-delay="0.4">
            <div className="footer-widget">
              <h3>Socials</h3>
              <ul className="footer-list">
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    Linkedin
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3 col-md-6 sm-padding" data-animate="" data-delay="0.5">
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
        </div>
        <div className="copyright-area copyright-logo-area">
          <Link to={ROUTES.personalPortfolio} className="footer-logo">
            <img src={assetUrl(footer.logoLight)} alt="logo" />
          </Link>
          <div>
            {' '}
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
      </div>
    </footer>
  );
}
