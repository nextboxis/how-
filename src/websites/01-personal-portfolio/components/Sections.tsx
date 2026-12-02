import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../../../shared/utils/media';
import { ROUTES } from '../../../shared/utils/navigation';
import { InfiniteTextScroller } from '../../../shared/components/InfiniteTextScroller';
import { PERSONAL_PORTFOLIO_DATA } from '../data';

const CURRENT_YEAR = new Date().getFullYear();

export function HeroSection() {
  const { hero } = PERSONAL_PORTFOLIO_DATA;
  return (
    <section className="personal-portfolio-hero scene preloader-animation">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span data-outline={hero.firstName}>{hero.firstName}</span> <br />{' '}
            <span data-outline={hero.lastName}>{hero.lastName}</span>
          </h1>
          <h2 className="hero-intro">
            <span>{hero.availabilityBadge}</span>I am <strong>creative</strong> <br />
            <strong>designer</strong> based <br /> in london.
          </h2>
          <div className="hero-desc">
            <p>
              I’m dedicated to <strong>crafting websites</strong> that bring your ideas to life,
              combining design and development
            </p>
            <a href="#contact" className="underline-btn white">
              {hero.ctaText} <i className="fa-regular fa-arrow-up-right"></i>
            </a>
          </div>
        </div>
        <div className="hero-men preloader-inner-el">
          <img
            className="layer"
            data-depth="0.2"
            src={assetUrl(hero.portraitImage)}
            alt="img"
          />
        </div>
        <ul className="hero-social horizontal">
          <li>Follow Me:</li>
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

export function AboutSection() {
  const { about } = PERSONAL_PORTFOLIO_DATA;
  return (
    <section className="about-section padding">
      <div className="container">
        <div className="section-heading">
          <h3 className="sub-heading">{about.subHeading}</h3>
          <h2
            className="text-anim-effect"
            data-split="line"
            data-effect="blur-effect"
            data-duration="2"
          >
            {about.statement}
          </h2>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="service-section padding">
      <div className="container">
        <ul className="studio-service-items">
          {PERSONAL_PORTFOLIO_DATA.services.map((svc) => (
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
      </div>
    </section>
  );
}

export function VideoSection() {
  return (
    <div className="video-section">
      <div className="container">
        <div className="parallax-view full-bleed">
          <video
            width="100%"
            loop
            muted
            autoPlay
            playsInline
            src={assetUrl(PERSONAL_PORTFOLIO_DATA.videoSrc)}
          ></video>
        </div>
      </div>
    </div>
  );
}

export function ZoomSection() {
  return (
    <section className="zoom-in-section-effect">
      <h2 className="section-zoom-text" data-effect="blur">
        {PERSONAL_PORTFOLIO_DATA.zoomText}
      </h2>
    </section>
  );
}

export function SelectedWorksSection() {
  return (
    <section className="work-portfolio bg-dark padding-bottom no-scroll-gap">
      <div className="container">
        <div className="section-heading big-heading white text-center mb-100">
          <h2
            className="text-anim-effect"
            data-split="line"
            data-effect="blur-effect"
            data-duration="2"
            style={{ lineHeight: 1 }}
          >
            {PERSONAL_PORTFOLIO_DATA.selectedWorksHeading}
          </h2>
        </div>
        <div className="portfolio-wrap row">
          {PERSONAL_PORTFOLIO_DATA.works.map((work) => (
            <div className="col-lg-6" key={work.title}>
              <div className={work.itemClass || 'portfolio-item'}>
                <Link
                  to={ROUTES.designStudio}
                  className="portfolio-thumb dl-parallax"
                  data-cursor="View"
                  data-cursor-color="#ffffff"
                >
                  <img src={assetUrl(work.image)} data-speed="0.8" alt="img" />
                </Link>
                <div className="portfolio-content">
                  <Link to={ROUTES.designStudio} className="portfolio-title white">
                    {work.title}
                  </Link>
                  <Link to={ROUTES.designStudio} className="portfolio-category">
                    {work.category} <span className="date">{work.year}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link
            to={ROUTES.designStudio}
            className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
            data-hover="white"
          >
            All Portfolios <i className="fa-regular fa-arrow-up-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function AwardsSection() {
  return (
    <section className="design-studio-awards bg-dark padding-bottom no-scroll-gap">
      <InfiniteTextScroller
        text={PERSONAL_PORTFOLIO_DATA.awardsScrollerText}
        dark
        wrapClass="mb-80"
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-10 offset-lg-1">
            <ul className="awards-wrap">
              {PERSONAL_PORTFOLIO_DATA.awards.map((award) => (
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

export function ContactSection() {
  const { contact } = PERSONAL_PORTFOLIO_DATA;
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'danger'; text: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormMsg({ type: 'success', text: 'Thank you! Your message has been received.' });
    setFullname('');
    setEmail('');
    setMessage('');
    window.setTimeout(() => setFormMsg(null), 5000);
  };

  return (
    <section id="contact" className="contact-section padding relative">
      <div
        className="bg-glow left"
        style={{ backgroundImage: `url("${assetUrl(contact.glowLeft)}")` }}
      ></div>
      <div
        className="bg-glow right"
        style={{ backgroundImage: `url("${assetUrl(contact.glowRight)}")` }}
      ></div>
      <div className="contact-hand">
        <img src={assetUrl(contact.handImage)} alt="img" />
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <ul className="contact-info">
              <li data-animate="" data-delay="0.2">
                Let’s craft something <br /> wild <span>together.</span>
              </li>
              <li className="phone" data-animate="" data-delay="0.3">
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </li>
              <li data-animate="" data-delay="0.4">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
          </div>
          <div className="col-lg-6">
            <div className="section-heading mb-50">
              <h3 className="sub-heading">{contact.subHeading}</h3>
              <h2
                className="text-anim-effect"
                data-split="line"
                data-effect="blur-effect"
                data-duration="2"
              >
                Let’s bring your <br />
                ideas to life
              </h2>
              <p>
                Have a project, idea, or challenge in mind? Let’s work together—
                <strong>I’m open to freelance projects</strong>, collaborations, and long-term
                partnerships.
              </p>
            </div>
            <div className="contact-form" data-animate="" data-delay="0.2">
              <form id="ajax_contact" className="form-horizontal" onSubmit={handleSubmit}>
                <div className="contact-form-group">
                  <div className="form-field">
                    <input
                      type="text"
                      id="fullname"
                      name="fullname"
                      className="form-control"
                      placeholder="Your Name"
                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field message">
                    <textarea
                      id="message"
                      name="message"
                      cols={30}
                      rows={4}
                      className="form-control"
                      placeholder="Message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  <div className="form-field submit-btn">
                    <button
                      id="submit"
                      className="default-btn"
                      type="submit"
                      data-text={contact.submitLabel}
                    >
                      {contact.submitLabel}
                    </button>
                  </div>
                </div>
                {formMsg && (
                  <div
                    id="form-messages"
                    className={`alert alert-${formMsg.type}`}
                    role="alert"
                    style={{ display: 'block' }}
                  >
                    {formMsg.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PortfolioFooter() {
  const { footer } = PERSONAL_PORTFOLIO_DATA;
  return (
    <footer className="footer-section portfolio-footer outside-spacing footer-white bg-grey relative">
      <div className="container">
        <div className="row footer-area">
          <div className="personal-footer-content">
            <h3>
              <span>{footer.badge}</span>
            </h3>
            <h2>
              <a href={footer.emailHref} className="bounce-text-anim">
                {footer.emailDisplay}
              </a>
            </h2>
            <a
              href="#contact"
              className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
            >
              {footer.ctaLabel} <i className="fa-regular fa-arrow-up-right"></i>
            </a>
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
      <div className="animated-dots">
        <span className="dot dot-left-right"></span>
        <span className="dot dot-up-down"></span>
        <span className="dot dot-up-down"></span>
        <span className="dot dot-rotate-center"></span>
        <span className="dot dot-left-right"></span>
        <span className="dot dot-rotate-center"></span>
      </div>
    </footer>
  );
}
