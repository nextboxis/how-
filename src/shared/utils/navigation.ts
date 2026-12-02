export interface NavLinkItem {
  label: string;
  to: string;
  children?: NavLinkItem[];
}

export const ROUTES = {
  personalPortfolio: '/index-personal-portfolio',
  brandingServices: '/branding-services',
  aboutUs: '/about-us',
  designStudio: '/index-design-studio',
  brandingAgency: '/index-branding-agency',
} as const;

export const MAIN_NAV_ITEMS: NavLinkItem[] = [
  {
    label: 'Home',
    to: ROUTES.personalPortfolio,
    children: [
      { label: 'Digital Agency', to: ROUTES.brandingAgency },
      { label: 'Branding Agency', to: ROUTES.brandingAgency },
      { label: 'Design Studio', to: ROUTES.designStudio },
      { label: 'Marketing Agency', to: ROUTES.brandingServices },
      { label: 'Personal Portfolio', to: ROUTES.personalPortfolio },
      { label: 'AI Startup', to: ROUTES.designStudio },
    ],
  },
  {
    label: 'Pages',
    to: '#',
    children: [
      {
        label: 'About',
        to: ROUTES.aboutUs,
        children: [
          { label: 'About Us', to: ROUTES.aboutUs },
          { label: 'About Me', to: ROUTES.personalPortfolio },
        ],
      },
      {
        label: 'Services',
        to: ROUTES.brandingServices,
        children: [
          { label: 'Agency Services', to: ROUTES.brandingServices },
          { label: 'Branding Services', to: ROUTES.brandingServices },
          { label: 'Marketing Services', to: ROUTES.brandingServices },
          { label: 'Service Details', to: ROUTES.brandingServices },
        ],
      },
      { label: 'Our Team', to: ROUTES.aboutUs },
      { label: 'Team Details', to: ROUTES.aboutUs },
      { label: 'Career Page', to: ROUTES.aboutUs },
      { label: 'Career Details', to: ROUTES.aboutUs },
      { label: 'Pricing', to: ROUTES.brandingServices },
      { label: 'Awards', to: ROUTES.designStudio },
      { label: "Faq's", to: ROUTES.brandingAgency },
      { label: '404 Error', to: ROUTES.personalPortfolio },
    ],
  },
  {
    label: 'Portfolios',
    to: ROUTES.personalPortfolio,
    children: [
      { label: 'Portfolio Fullscreen', to: ROUTES.designStudio },
      { label: 'Portfolio Masonry', to: ROUTES.brandingAgency },
      { label: 'Portfolio 2 Columns', to: ROUTES.personalPortfolio },
      { label: 'Portfolio 3 Columns', to: ROUTES.brandingAgency },
      { label: 'Portfolio 4 Columns', to: ROUTES.designStudio },
      { label: 'Portfolio Details', to: ROUTES.personalPortfolio },
    ],
  },
  {
    label: 'Shop',
    to: ROUTES.brandingAgency,
    children: [
      { label: 'Shop Page', to: ROUTES.brandingAgency },
      { label: 'Shop Fullwidth', to: ROUTES.brandingAgency },
      { label: 'Shop Details', to: ROUTES.brandingAgency },
    ],
  },
  {
    label: 'Blog',
    to: ROUTES.brandingServices,
    children: [
      { label: 'Standard', to: ROUTES.brandingServices },
      { label: 'Grid Layout', to: ROUTES.aboutUs },
      { label: 'Grid Sidebar', to: ROUTES.brandingServices },
      { label: 'Masonry', to: ROUTES.designStudio },
      { label: 'Blog Details', to: ROUTES.brandingAgency },
    ],
  },
  {
    label: 'Contact',
    to: `${ROUTES.personalPortfolio}#contact`,
  },
];

export const OFFCANVAS_NAV_ITEMS: NavLinkItem[] = [
  {
    label: 'Home',
    to: ROUTES.personalPortfolio,
    children: [
      { label: 'Digital Agency', to: ROUTES.brandingAgency },
      { label: 'Branding Agency', to: ROUTES.brandingAgency },
      { label: 'Design Studio', to: ROUTES.designStudio },
      { label: 'Marketing Agency', to: ROUTES.brandingServices },
      { label: 'Personal Portfolio', to: ROUTES.personalPortfolio },
      { label: 'AI Startup', to: ROUTES.designStudio },
    ],
  },
  {
    label: 'Pages',
    to: '#',
    children: [
      { label: 'About Us', to: ROUTES.aboutUs },
      { label: 'About Me', to: ROUTES.personalPortfolio },
      { label: 'Agency Services', to: ROUTES.brandingServices },
      { label: 'Branding Services', to: ROUTES.brandingServices },
      { label: 'Marketing Services', to: ROUTES.brandingServices },
      { label: 'Service Details', to: ROUTES.brandingServices },
      { label: 'Our Team', to: ROUTES.aboutUs },
      { label: 'Team Details', to: ROUTES.aboutUs },
      { label: 'Career Page', to: ROUTES.aboutUs },
      { label: 'Career Details', to: ROUTES.aboutUs },
      { label: 'Pricing', to: ROUTES.brandingServices },
      { label: 'Awards', to: ROUTES.designStudio },
      { label: "Faq's", to: ROUTES.brandingAgency },
      { label: '404 Error', to: ROUTES.personalPortfolio },
    ],
  },
  {
    label: 'Portfolios',
    to: ROUTES.personalPortfolio,
    children: [
      { label: 'Portfolio Fullscreen', to: ROUTES.designStudio },
      { label: 'Portfolio Masonry', to: ROUTES.brandingAgency },
      { label: 'Portfolio 2 Columns', to: ROUTES.personalPortfolio },
      { label: 'Portfolio 3 Columns', to: ROUTES.brandingAgency },
      { label: 'Portfolio 4 Columns', to: ROUTES.designStudio },
      { label: 'Portfolio Details', to: ROUTES.personalPortfolio },
    ],
  },
  {
    label: 'Shop',
    to: ROUTES.brandingAgency,
    children: [
      { label: 'Shop Page', to: ROUTES.brandingAgency },
      { label: 'Shop Fullwidth', to: ROUTES.brandingAgency },
      { label: 'Shop Details', to: ROUTES.brandingAgency },
    ],
  },
  {
    label: 'Blog',
    to: ROUTES.brandingServices,
    children: [
      { label: 'Standard', to: ROUTES.brandingServices },
      { label: 'Grid Layout', to: ROUTES.aboutUs },
      { label: 'Grid Sidebar', to: ROUTES.brandingServices },
      { label: 'Masonry', to: ROUTES.designStudio },
      { label: 'Blog Details', to: ROUTES.brandingAgency },
    ],
  },
  {
    label: 'Contact',
    to: `${ROUTES.personalPortfolio}#contact`,
  },
];

export const SITE_CONTACT = {
  phoneDisplay: '+2 456 34324 45',
  phoneHref: 'tel:7045550127',
  email: 'aurax@example.com',
  offcanvasEmail: 'hello@gmail.com',
  addressLine1: '3770 Hidden Meadow Drive',
  addressLine2: 'Venturia, ND 58489',
  addressSingleLine: '3770 Hidden Meadow Drive Venturia, ND 58489',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d8826.923787362664!2d-118.27754354757262!3d34.03471770929568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20California%2C%20Hoa%20K%E1%BB%B3!5e0!3m2!1svi!2s!4v1566525118697!5m2!1svi!2s',
};
