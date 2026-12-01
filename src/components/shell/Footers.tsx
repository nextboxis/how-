import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../../data/media';
import { ROUTES, SITE_CONTACT } from '../../data/navigation';

const CURRENT_YEAR = new Date().getFullYear();

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'danger'; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus(null);
    window.setTimeout(() => {
      setSubmitting(false);
      setStatus({ type: 'success', text: 'Thank you for subscribing to our newsletter.' });
      setEmail('');
      window.setTimeout(() => setStatus(null), 5000);
    }, 300);
  };

  return (
    <form id="ajax_mc_form" className="subscribe-form" onSubmit={handleSubmit}>
      <div className="mc-fields">
        <input
          id="mc_email"
          className="form-control"
          type="email"
          name="mc_email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="submit" disabled={submitting} aria-label="Subscribe">
          <i className="fa-sharp fa-light fa-arrow-right-long"></i>
        </button>
      </div>
      <div className="clearfix"></div>
      {status && (
        <div
          id="mc-form-messages"
          className={`alert alert-${status.type}`}
          role="alert"
          style={{ display: 'block' }}
        >
          {status.text}
        </div>
      )}
    </form>
  );
}

/** Variant 1: Personal Portfolio warm-grey CTA footer */
export function PortfolioFooter() {
  return (
    <footer className="footer-section portfolio-footer outside-spacing footer-white bg-grey relative">
      <div className="container">
        <div className="row footer-area">
          <div className="personal-footer-content">
            <h3>
              <span>Available for freelance work</span>
            </h3>
            <h2>
              <a href="mailto:hello@yourbrand.com" className="bounce-text-anim">
                hello@yourbrand
              </a>
            </h2>
            <Link
              to={`${ROUTES.personalPortfolio}#contact`}
              className="circle-btn fill btn-bg-move-effect btn-elastic-effect"
            >
              Hire Me <i className="fa-regular fa-arrow-up-right"></i>
            </Link>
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

/** Variant 2: Branding Services & About Us dark agency footer */
export function MarketingAgencyFooter() {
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
                  <p>{SITE_CONTACT.addressSingleLine}</p>
                </li>
                <li className="phone">
                  <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="copyright-area copyright-logo-area">
          <Link to={ROUTES.personalPortfolio} className="footer-logo">
            <img src={assetUrl('assets/img/logo-light.png')} alt="logo" />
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

/** Variant 3: Design Studio warm-grey 4-column newsletter footer */
export function DesignStudioFooter() {
  return (
    <footer className="footer-section outside-spacing footer-white bg-grey">
      <div className="container">
        <div className="row footer-area gx-0 gx-md-5 gy-5 gy-md-0">
          <div className="col-lg-3 col-md-6" data-animate="" data-delay="0.2">
            <div className="footer-widget about-widget">
              <Link to={ROUTES.personalPortfolio} className="footer-logo mb-20">
                <img src={assetUrl('assets/img/logo-dark.png')} alt="logo" />
              </Link>
              <p>
                We are a creative studio that specializes in providing high-quality design and
                branding solutions.
              </p>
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
                  <p>{SITE_CONTACT.addressSingleLine}</p>
                </li>
                <li className="phone">
                  <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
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

/** Variant 4: Branding Agency compact single-row warm-grey footer */
export function BrandingAgencyFooter() {
  return (
    <footer className="branding-agency-footer footer-white bg-grey">
      <div className="container">
        <div className="row footer-area align-items-center">
          <div className="col-lg-6" data-animate="" data-delay="0.2">
            <div className="footer-widget">
              <Link to={ROUTES.personalPortfolio} className="footer-logo">
                <img src={assetUrl('assets/img/logo-dark.png')} alt="logo" />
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
