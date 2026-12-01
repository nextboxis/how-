import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../data/media';
import { ROUTES, SITE_CONTACT } from '../data/navigation';
import { PERSONAL_PORTFOLIO_WORKS, TESTIMONIALS_DETAILED } from '../data/siteContent';
import { useAuraxPageEffects } from '../hooks/useAuraxPageEffects';
import { MainHeader } from '../components/shell/MainHeader';
import { BottomBlurOverlay } from '../components/shell/BottomBlurOverlay';
import { ScrollToTopButton } from '../components/shell/ScrollToTopButton';
import { PortfolioFooter } from '../components/shell/Footers';
import { PhysicsCapsules } from '../components/interactive/PhysicsCapsules';
import {
  AwardsSection,
  HoverServiceList,
  TestimonialSection,
  ZoomTransitionSection,
} from '../components/sections/SharedSections';

export function PersonalPortfolioPage() {
  useAuraxPageEffects('personal-portfolio');

  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formMsg, setFormMsg] = useState<{ type: 'success' | 'danger'; text: string } | null>(null);

  useEffect(() => {
    document.title = 'Aurax - Personal Portfolio';
  }, []);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormMsg({
      type: 'success',
      text: 'Thank you! Your message has been received.',
    });
    setFullname('');
    setEmail('');
    setMessage('');
    window.setTimeout(() => setFormMsg(null), 5000);
  };

  return (
    <>
      <MainHeader variant="drawer" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <section className="personal-portfolio-hero scene preloader-animation">
              <div className="container">
                <div className="hero-content">
                  <h1 className="hero-title">
                    <span data-outline="Antonio">Antonio</span> <br />{' '}
                    <span data-outline="notson">notson</span>
                  </h1>
                  <h2 className="hero-intro">
                    <span>Available for freelance</span>I am <strong>creative</strong> <br />
                    <strong>designer</strong> based <br /> in london.
                  </h2>
                  <div className="hero-desc">
                    <p>
                      I’m dedicated to <strong>crafting websites</strong> that bring your ideas to
                      life, combining design and development
                    </p>
                    <a href="#contact" className="underline-btn white">
                      Hire me now <i className="fa-regular fa-arrow-up-right"></i>
                    </a>
                  </div>
                </div>
                <div className="hero-men preloader-inner-el">
                  <img
                    className="layer"
                    data-depth="0.2"
                    src={assetUrl('assets/img/hero-personal-portfolio-men.webp')}
                    alt="img"
                  />
                </div>
                <ul className="hero-social horizontal">
                  <li>Follow Me:</li>
                  <li>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      fb
                    </a>
                  </li>
                  <li>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      tw
                    </a>
                  </li>
                  <li>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      ig
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <section className="about-section padding">
              <div className="container">
                <div className="section-heading">
                  <h3 className="sub-heading">Some words about me</h3>
                  <h2
                    className="text-anim-effect"
                    data-split="line"
                    data-effect="blur-effect"
                    data-duration="2"
                  >
                    I design impactful digital experiences using a user-centered, iterative
                    process— beginning with research and ideation, then shaping insights into
                    intuitive wireframes and polished high-fidelity prototypes..
                  </h2>
                </div>
              </div>
            </section>

            <PhysicsCapsules />

            <section className="service-section padding">
              <div className="container">
                <HoverServiceList />
              </div>
            </section>

            <div className="video-section">
              <div className="container">
                <div className="parallax-view full-bleed">
                  <video
                    width="100%"
                    loop
                    muted
                    autoPlay
                    playsInline
                    src={assetUrl('assets/img/video.mp4')}
                  ></video>
                </div>
              </div>
            </div>

            <ZoomTransitionSection />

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
                    Selected Works
                  </h2>
                </div>
                <div className="portfolio-wrap row">
                  {PERSONAL_PORTFOLIO_WORKS.map((work) => (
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

            <TestimonialSection
              variant="dark-3d"
              items={TESTIMONIALS_DETAILED}
              headingLine1="Real stories from our"
              headingLine2="happy clients!"
              subtitle="Our main digital process begins with comprehensive analysis of your brand and market."
            />

            <AwardsSection paddingClass="padding-bottom" animateRows />

            <section id="contact" className="contact-section padding relative">
              <div
                className="bg-glow left"
                style={{ backgroundImage: `url("${assetUrl('assets/img/glow-4.png')}")` }}
              ></div>
              <div
                className="bg-glow right"
                style={{ backgroundImage: `url("${assetUrl('assets/img/glow-3.png')}")` }}
              ></div>
              <div className="contact-hand">
                <img src={assetUrl('assets/img/contact-hand.png')} alt="img" />
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-lg-6">
                    <ul className="contact-info">
                      <li data-animate="" data-delay="0.2">
                        Let’s craft something <br /> wild <span>together.</span>
                      </li>
                      <li className="phone" data-animate="" data-delay="0.3">
                        <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
                      </li>
                      <li data-animate="" data-delay="0.4">
                        <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
                      </li>
                    </ul>
                  </div>
                  <div className="col-lg-6">
                    <div className="section-heading mb-50">
                      <h3 className="sub-heading">Get in touch</h3>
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
                        <strong>I’m open to freelance projects</strong>, collaborations, and
                        long-term partnerships.
                      </p>
                    </div>
                    <div className="contact-form" data-animate="" data-delay="0.2">
                      <form
                        id="ajax_contact"
                        className="form-horizontal"
                        onSubmit={handleContactSubmit}
                      >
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
                              data-text="Send Massage"
                            >
                              Send Massage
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

            <PortfolioFooter />
          </main>
        </div>
      </div>

      <BottomBlurOverlay />
      <ScrollToTopButton />
    </>
  );
}
