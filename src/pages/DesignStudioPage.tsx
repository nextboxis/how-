import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../data/media';
import { ROUTES } from '../data/navigation';
import { DESIGN_STUDIO_MARQUEE_IMAGES, TESTIMONIALS_DETAILED } from '../data/siteContent';
import { useAuraxPageEffects } from '../hooks/useAuraxPageEffects';
import { MainHeader } from '../components/shell/MainHeader';
import { BottomBlurOverlay } from '../components/shell/BottomBlurOverlay';
import { ScrollToTopButton } from '../components/shell/ScrollToTopButton';
import { DesignStudioFooter } from '../components/shell/Footers';
import { ImageTrailLayer } from '../components/interactive/ImageTrailHero';
import {
  AwardsSection,
  BlogSection,
  HoverServiceList,
  SponsorMarquee,
  TeamGridSection,
  TestimonialSection,
  ZoomTransitionSection,
} from '../components/sections/SharedSections';

export function DesignStudioPage() {
  useAuraxPageEffects('design-studio');

  useEffect(() => {
    document.title = 'Aurax - Design Studio';
  }, []);

  const marqueeSet = [...DESIGN_STUDIO_MARQUEE_IMAGES, ...DESIGN_STUDIO_MARQUEE_IMAGES];

  return (
    <>
      <MainHeader variant="drawer" />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <section className="design-studio-hero">
              <div className="container">
                <div className="hero-content">
                  <h1 className="hero-title">
                    <span>creative</span> <br />
                    <span>studio</span>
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
                <img
                  className="hero-img shape-rotate"
                  src={assetUrl('assets/img/cristal.png')}
                  alt=""
                />
                <div className="hero-shape style-2">
                  <span data-speed="1.15"></span>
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
              <ImageTrailLayer />
            </section>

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
                          We provide brilliant idea to grow the startup — agency with your sharp
                          brand.
                        </h2>
                      </div>
                      <div className="about-desc">
                        <p>
                          We go beyond design—we build meaningful experiences that truly resonate.
                          Our team of creative designers, strategic thinkers, and innovators work
                          together to turn ideas into impact.
                        </p>
                        <p>
                          Transforming your digital presence with comprehensive marketing
                          solutions. Our experts combines innovative strategies with advanced
                          technology.
                        </p>
                        <Link
                          to={ROUTES.aboutUs}
                          className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
                        >
                          Explore More <i className="fa-regular fa-arrow-up-right"></i>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="about-right-wrap">
                      <img
                        className="about-img-left"
                        src={assetUrl('assets/img/img05.webp')}
                        alt="img"
                        data-speed="0.9"
                      />
                      <img src={assetUrl('assets/img/img03.webp')} alt="img" data-speed="0.9" />
                      <div className="about-info">
                        <h2>
                          17 <span>m</span>
                        </h2>
                        <p>We helped to get companies with $17M+ funding...</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="section-image">
              <div className="container dl-parallax overflow-hidden">
                <img src={assetUrl('assets/img/img04.webp')} alt="img" data-speed="0.6" />
              </div>
            </div>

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
                    <HoverServiceList />
                  </div>
                </div>
              </div>
            </section>

            <section className="scrolling-project-section">
              <div className="container">
                <div className="section-heading big-heading text-center mb-60">
                  <h2
                    className="text-anim-effect"
                    data-split="line"
                    data-effect="blur-effect"
                    data-duration="1.5"
                  >
                    Portfolios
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

            <ZoomTransitionSection />

            <TeamGridSection variant="dark" />

            <AwardsSection paddingClass="padding-bottom" animateRows />

            <TestimonialSection
              variant="light-rotate"
              items={TESTIMONIALS_DETAILED}
              headingLine1="Real stories from our"
              headingLine2="happy clients!"
            />

            <SponsorMarquee />

            <BlogSection paddingClass="padding" headerVariant="studio" useSizedCards />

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
                    Get in touch <i className="fa-regular fa-arrow-up-right"></i>
                  </Link>
                </div>
              </div>
            </section>

            <DesignStudioFooter />
          </main>
        </div>
      </div>

      <BottomBlurOverlay />
      <ScrollToTopButton />
    </>
  );
}
