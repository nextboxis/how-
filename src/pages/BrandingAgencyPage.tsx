import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../data/media';
import { ROUTES } from '../data/navigation';
import { BRANDING_AGENCY_WORKS, TESTIMONIALS_DETAILED } from '../data/siteContent';
import { useAuraxPageEffects } from '../hooks/useAuraxPageEffects';
import { MainHeader } from '../components/shell/MainHeader';
import { BottomBlurOverlay } from '../components/shell/BottomBlurOverlay';
import { ScrollToTopButton } from '../components/shell/ScrollToTopButton';
import { BrandingAgencyFooter } from '../components/shell/Footers';
import { FaqAccordion } from '../components/interactive/FaqAccordion';
import {
  AwardsSection,
  BlogSection,
  BrandingServiceBlocks,
  DigitalAgencyAbout,
  TestimonialSection,
} from '../components/sections/SharedSections';

export function BrandingAgencyPage() {
  useAuraxPageEffects('branding-agency');

  useEffect(() => {
    document.title = 'Aurax - Branding Agency';
  }, []);

  return (
    <>
      <MainHeader variant="horizontal" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <section className="branding-agency-hero preloader-animation">
              <div className="container preloader-inner-el">
                <div className="hero-content">
                  <h1 className="hero-title">
                    <span>strategy</span> <br />
                    <span>branding design</span> <br />
                    <span>impact</span>
                  </h1>
                  <p className="hero-desc">
                    Our versatile team is built of designers, <br />
                    developers and digital marketers who <br />
                    all bring unique experience.
                  </p>
                  <img src={assetUrl('assets/img/star-of-life.svg')} alt="img" />
                </div>
                <div className="hero-shape style-3">
                  <span data-speed="0.9"></span>
                  <span></span>
                </div>
                <ul className="hero-social horizontal">
                  <li>Follow Us:</li>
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

            <div className="video-section">
              <video
                className="video-wrap"
                src={assetUrl('assets/img/video.mp4')}
                loop
                muted
                autoPlay
                playsInline
              ></video>
            </div>

            <DigitalAgencyAbout elasticCta={false} />

            <BrandingServiceBlocks paddingBottom />

            <section className="branding-agency-portfolio padding">
              <div className="container">
                <div className="row mb-80">
                  <div className="col-lg-4">
                    <h3 className="sub-heading">Recent works</h3>
                  </div>
                  <div className="col-lg-8">
                    <div className="section-heading mb-20">
                      <h2
                        className="text-anim-effect"
                        data-split="line"
                        data-effect="blur-effect"
                        data-duration="1.5"
                      >
                        Born from deep passion, built with true purpose!
                      </h2>
                    </div>
                    <Link to={ROUTES.personalPortfolio} className="underline-btn">
                      Browse all portfolios <i className="fa-regular fa-arrow-up-right"></i>
                    </Link>
                  </div>
                </div>
                <div className="row g-5">
                  {BRANDING_AGENCY_WORKS.map((work) => (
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

            <section className="branding-agency-content relative">
              <div className="container">
                <div
                  className="bg-glow"
                  style={{ backgroundImage: `url("${assetUrl('assets/img/glow-2.png')}")` }}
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
                        Crafting exceptional digital experiences through design and development
                        since year 2017.
                      </h2>
                    </div>
                    <div className="btn-group">
                      <Link to={ROUTES.aboutUs} className="default-btn">
                        More about us
                      </Link>
                      <Link to={`${ROUTES.personalPortfolio}#contact`} className="underline-btn">
                        Lets get started <i className="fa-regular fa-arrow-up-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="parallax-view full-bleed">
                  <img src={assetUrl('assets/img/img06.webp')} alt="image" data-speed="0.8" />
                </div>
              </div>
            </section>

            <AwardsSection paddingClass="padding" animateRows={false} />

            <TestimonialSection
              variant="light-grid"
              items={TESTIMONIALS_DETAILED}
              headingLine1="What they say"
              headingLine2="about us!"
            />

            <FaqAccordion />

            <BlogSection paddingClass="padding" headerVariant="three-col" useSizedCards={false} />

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

            <BrandingAgencyFooter />
          </main>
        </div>
      </div>

      <BottomBlurOverlay />
      <ScrollToTopButton />
    </>
  );
}
