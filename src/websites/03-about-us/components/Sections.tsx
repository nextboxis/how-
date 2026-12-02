import { Link } from 'react-router-dom';
import { assetUrl } from '../../../shared/utils/media';
import { ROUTES } from '../../../shared/utils/navigation';
import { NewsletterForm } from '../../../shared/components/NewsletterForm';
import { ABOUT_US_DATA } from '../data';

const CURRENT_YEAR = new Date().getFullYear();

export function PageHeaderSection() {
  return (
    <section className="page-header preloader-animation">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            <div className="page-header-info preloader-inner-el">
              <div className="page-header-content">
                <h4>{ABOUT_US_DATA.header.eyebrow}</h4>
                <h2>
                  Provide brilliant idea to <br />
                  grow the startup
                </h2>
              </div>
            </div>
          </div>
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

export function EditorialImageSection() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-8 offset-lg-4">
          <div className="about-us-thumb">
            <img src={assetUrl(ABOUT_US_DATA.editorialImage)} alt="img" data-speed="0.6" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AgencyAboutSection() {
  const { agencyAbout } = ABOUT_US_DATA;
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
              <Link
                to={ROUTES.aboutUs}
                className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
              >
                {agencyAbout.ctaLabel} <i className="fa-regular fa-arrow-up-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeamSection() {
  const { team } = ABOUT_US_DATA;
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
            {team.ctaLabel}
          </Link>
        </div>
        <div className="row gy-lg-0 gy-4">
          {team.members.map((member) => (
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

export function ScaleUpImageSection() {
  return (
    <div className="section-image scale-up-img">
      <img
        className="scale-up"
        src={assetUrl(ABOUT_US_DATA.scaleUpImage)}
        alt="img"
        data-speed="0.6"
        data-lag="0"
      />
    </div>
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
              {ABOUT_US_DATA.sponsors.map((src) => (
                <li key={src}>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <img src={assetUrl(src)} alt="sponsor" />
                  </a>
                </li>
              ))}
              {ABOUT_US_DATA.sponsors.map((src) => (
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
  const { blog } = ABOUT_US_DATA;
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

export function AboutFooter() {
  const { footer } = ABOUT_US_DATA;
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
