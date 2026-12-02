import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { assetUrl } from '../utils/media';
import {
  MAIN_NAV_ITEMS,
  OFFCANVAS_NAV_ITEMS,
  ROUTES,
  SITE_CONTACT,
  type NavLinkItem,
} from '../utils/navigation';

interface MainHeaderProps {
  variant: 'drawer' | 'horizontal';
}

function SplitChars({ text }: { text: string }) {
  return (
    <>
      {text.split('').map((ch, idx) => (
        <span key={`${ch}-${idx}`}>{ch}</span>
      ))}
    </>
  );
}

function DesktopSubmenu({ items }: { items: NavLinkItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.label} className={item.children ? 'dropdown_menu' : undefined}>
          {item.to === '#' ? (
            <a href="#" onClick={(e) => e.preventDefault()}>
              {item.label}
            </a>
          ) : (
            <Link to={item.to}>{item.label}</Link>
          )}
          {item.children && <DesktopSubmenu items={item.children} />}
        </li>
      ))}
    </ul>
  );
}

export function MainHeader({ variant }: MainHeaderProps) {
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openOffcanvasMenus, setOpenOffcanvasMenus] = useState<Record<string, boolean>>({});
  const [openMobileMenus, setOpenMobileMenus] = useState<Record<string, boolean>>({});

  // Close overlays on route navigation
  useEffect(() => {
    setOffcanvasOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    document.body.classList.remove('open-search-box');
  }, [location.pathname, location.hash]);

  // Sync sticky header state on desktop (>=992px)
  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 992) {
        setIsSticky(window.scrollY >= 80);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Sync search overlay body class
  useEffect(() => {
    if (searchOpen) {
      document.body.classList.add('open-search-box');
    } else {
      document.body.classList.remove('open-search-box');
    }
    return () => {
      document.body.classList.remove('open-search-box');
    };
  }, [searchOpen]);

  // Escape key closes drawer or search overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOffcanvasOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleOffcanvasMenu = (label: string) => {
    setOpenOffcanvasMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const toggleMobileMenu = (label: string) => {
    setOpenMobileMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const headerClass = [
    'main-header',
    variant === 'horizontal' ? 'dark-text' : '',
    isSticky ? 'sticky-fixed-top' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={headerClass} data-sticky="true">
        <div className="container">
          <div className="main-header-wapper">
            <div className="site-logo">
              <Link to={ROUTES.personalPortfolio}>
                <img src={assetUrl('assets/img/logo-light.png')} alt="aurax" />
              </Link>
              <Link to={ROUTES.personalPortfolio} className="logo-dark">
                <img src={assetUrl('assets/img/logo-dark.png')} alt="aurax" />
              </Link>
            </div>
            <div className="main-header-info">
              <div className="header-menu-wrap">
                {variant === 'horizontal' ? (
                  <ul className="nav-menu">
                    {MAIN_NAV_ITEMS.map((item) => (
                      <li
                        key={item.label}
                        className={item.children ? 'dropdown_menu' : undefined}
                      >
                        {item.to === '#' ? (
                          <a
                            href="#"
                            data-text={item.label}
                            onClick={(e) => e.preventDefault()}
                          >
                            <SplitChars text={item.label} />
                          </a>
                        ) : (
                          <Link to={item.to} data-text={item.label}>
                            <SplitChars text={item.label} />
                          </Link>
                        )}
                        {item.children && <DesktopSubmenu items={item.children} />}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="nav-menu"></ul>
                )}
              </div>

              <div className="menu-right-item">
                {variant === 'drawer' ? (
                  <>
                    <div className="call-us">
                      <i className="fa-sharp fa-light fa-phone-flip"></i>
                      <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
                    </div>
                    <button
                      type="button"
                      className="offcanvas-open-menu-btn btn-elastic-effect"
                      data-max="10"
                      onClick={() => setOffcanvasOpen(true)}
                    >
                      <span className="lines">
                        <span></span>
                        <span></span>
                      </span>
                      Menu
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="mobile-menu-action"
                      onClick={() => setMobileMenuOpen((v) => !v)}
                    >
                      Menu
                      <span>
                        <span></span>
                        <span></span>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="menu-search d-none d-lg-block"
                      aria-label="Open search"
                      onClick={() => setSearchOpen(true)}
                    >
                      <i className="fa-light fa-magnifying-glass"></i>
                    </button>
                    <Link
                      to={`${ROUTES.personalPortfolio}#contact`}
                      className="default-btn d-none d-lg-flex"
                    >
                      Join With Us
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile navigation menu (for horizontal header variant) */}
      {variant === 'horizontal' && (
        <div
          className={`mobile-navigation-menu${mobileMenuOpen ? ' open-mobile-menu' : ''}`}
        >
          <button
            id="mobile-menu-close"
            type="button"
            aria-label="Close mobile menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24"
              viewBox="0 -960 960 960"
              width="24"
              fill="currentColor"
            >
              <path d="M256-213.847 213.847-256l224-224-224-224L256-746.153l224 224 224-224L746.153-704l-224 224 224 224L704-213.847l-224-224-224 224Z" />
            </svg>
          </button>
          <ul className="nav-menu">
            {MAIN_NAV_ITEMS.map((item) => {
              const isOpen = !!openMobileMenus[item.label];
              return (
                <li
                  key={item.label}
                  className={
                    item.children
                      ? `dropdown_menu${isOpen ? ' dropdown-open' : ''}`
                      : undefined
                  }
                >
                  {item.to === '#' ? (
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        toggleMobileMenu(item.label);
                      }}
                    >
                      {item.label}
                      <span></span>
                    </a>
                  ) : (
                    <Link to={item.to}>
                      {item.label}
                      <span></span>
                    </Link>
                  )}
                  {item.children && (
                    <>
                      <ul style={{ display: isOpen ? 'block' : 'none' }}>
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link to={sub.to}>{sub.label}</Link>
                          </li>
                        ))}
                      </ul>
                      <span
                        className={`dropdown-plus${isOpen ? ' dropdown-open' : ''}`}
                        onClick={() => toggleMobileMenu(item.label)}
                      ></span>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Split Off-Canvas Drawer (for drawer header variant) */}
      {variant === 'drawer' && (
        <div
          className={`offcanvas-area p-relative offcanvas-white-bg${
            offcanvasOpen ? ' opened' : ''
          }`}
        >
          <div className="offcanvas-bg is-left left-box"></div>
          <div className="offcanvas-bg is-right right-box d-none d-md-block"></div>
          <div className="offcanvas-wrapper">
            <div className="offcanvas-left left-box">
              <div
                className="bg-glow"
                style={{
                  backgroundImage: `url("${assetUrl('assets/img/glow-4.png')}")`,
                }}
              ></div>
              <div className="offcanvas-left-wrap d-flex justify-content-between align-items-center">
                <div className="offcanvas-logo">
                  <Link to={ROUTES.personalPortfolio}>
                    <img
                      className="logo-light"
                      src={assetUrl('assets/img/logo-light.png')}
                      alt="aurax"
                    />
                    <img
                      className="logo-dark"
                      src={assetUrl('assets/img/logo-dark.png')}
                      alt="aurax"
                    />
                  </Link>
                </div>
                <div className="offcanvas-close d-md-none">
                  <button
                    type="button"
                    className="offcanvas-close-btn"
                    onClick={() => setOffcanvasOpen(false)}
                  >
                    <span className="text">
                      <span>close</span>
                    </span>
                    <svg
                      width="38"
                      height="38"
                      viewBox="0 0 38 38"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.80859 9.80762L28.1934 28.1924"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.80859 28.1924L28.1934 9.80761"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="offcanvas-menu">
                <nav>
                  <ul className="offcanvas-menu-items">
                    {OFFCANVAS_NAV_ITEMS.map((item) => {
                      const hasSub = Boolean(item.children?.length);
                      const expanded = !!openOffcanvasMenus[item.label];
                      return (
                        <li
                          key={item.label}
                          className={`has-dropdown is-active${expanded ? ' active' : ''}`}
                        >
                          {hasSub ? (
                            <a
                              href="#"
                              data-text={item.label}
                              onClick={(e) => {
                                e.preventDefault();
                                toggleOffcanvasMenu(item.label);
                              }}
                            >
                              <SplitChars text={item.label} />
                            </a>
                          ) : (
                            <Link to={item.to} data-text={item.label}>
                              <SplitChars text={item.label} />
                            </Link>
                          )}
                          {hasSub && item.children && (
                            <>
                              <ul
                                className="submenu"
                                style={{ display: expanded ? 'block' : 'none' }}
                              >
                                {item.children.map((sub) => (
                                  <li key={sub.label}>
                                    <Link to={sub.to}>{sub.label}</Link>
                                  </li>
                                ))}
                              </ul>
                              <button
                                type="button"
                                className="offcanvas-menu-close"
                                aria-label={`Toggle ${item.label}`}
                                onClick={() => toggleOffcanvasMenu(item.label)}
                              >
                                <i className="fa-solid fa-plus"></i>
                              </button>
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </div>
            <div className="offcanvas-right right-box d-none d-md-block p-relative">
              <div className="offcanvas-close">
                <button
                  type="button"
                  className="offcanvas-close-btn"
                  onClick={() => setOffcanvasOpen(false)}
                >
                  <span className="text">
                    <span>close</span>
                  </span>
                  <svg
                    width="38"
                    height="38"
                    viewBox="0 0 38 38"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.80859 9.80762L28.1934 28.1924"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.80859 28.1924L28.1934 9.80761"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <div className="offcanvas-info-box">
                <div className="map-wrapper">
                  {offcanvasOpen && (
                    <iframe
                      title="Studio Location"
                      src={SITE_CONTACT.mapEmbedUrl}
                      width="100%"
                      height="150"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                    ></iframe>
                  )}
                </div>

                <h4 className="offcanvas-info-title">Get In Touch</h4>
                <div className="offcanvas-info-item">
                  <label className="mb-10">Phone</label>
                  <a className="tp-line-white" href="tel:42345678910">
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                </div>
                <div className="offcanvas-info-item">
                  <label className="mb-10">Email</label>
                  <a
                    className="tp-line-white"
                    href={`mailto:${SITE_CONTACT.offcanvasEmail}`}
                  >
                    {SITE_CONTACT.offcanvasEmail}
                  </a>
                </div>
                <div className="offcanvas-info-item">
                  <label className="mb-10">Address</label>
                  <a
                    className="tp-line-white"
                    href="https://maps.app.goo.gl/hgEJPC1aSJz1aa8n8"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {SITE_CONTACT.addressLine1} <br />
                    {SITE_CONTACT.addressLine2}
                  </a>
                </div>
                <div className="offcanvas-info-item">
                  <label className="mb-15">Follow us</label>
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
            </div>
          </div>
        </div>
      )}

      {/* Search Overlay (for horizontal header variant) */}
      {variant === 'horizontal' && (
        <>
          <div id="popup-search-box">
            <div className="box-inner-wrap d-flex align-items-center">
              <form
                id="form"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                }}
              >
                <input
                  id="popup-search"
                  type="text"
                  name="s"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type keywords here..."
                  autoFocus={searchOpen}
                />
                <button id="popup-search-button" type="submit" name="submit">
                  <i className="fa-light fa-magnifying-glass"></i>
                </button>
              </form>
              <div className="search-close" onClick={() => setSearchOpen(false)}>
                <i className="fa-light fa-xmark"></i>
              </div>
            </div>
          </div>
          <div id="searchbox-overlay" onClick={() => setSearchOpen(false)}></div>
        </>
      )}
    </>
  );
}
