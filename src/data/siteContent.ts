export interface SkillCapsule {
  src: string;
  alt: string;
}

export interface HoverServiceItem {
  count: string;
  title: string;
  description: string;
  features: string[];
  revealImage: string;
}

export interface BrandingServiceBlock {
  count: string;
  title: string;
  description: string;
  image: string;
  variantClass?: string;
  tags: string[];
}

export interface AwardItem {
  org: string;
  title: string;
  year: string;
  icon: string;
  delay: string;
}

export interface TestimonialItem {
  ratingInfo: string;
  quote: string;
  author: string;
  role: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  overlayText: string;
  speed?: string;
  delay: string;
}

export interface BlogPost {
  image: string;
  category: string;
  author: string;
  date: string;
  title: string;
  cardSizeClass: 'medium' | 'big' | 'small' | '';
  delay: string;
}

export interface PortfolioWorkItem {
  image: string;
  title: string;
  category: string;
  year: string;
  itemClass?: string;
  colClass?: string;
  thumbClass?: string;
  delay?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SKILL_CAPSULES: SkillCapsule[] = [
  { src: 'assets/img/figma.svg', alt: 'figma' },
  { src: 'assets/img/photoshop.svg', alt: 'photoshop' },
  { src: 'assets/img/adobe-xd.svg', alt: 'adobe' },
  { src: 'assets/img/vs-code.svg', alt: 'code' },
  { src: 'assets/img/illustrator.svg', alt: 'illustrator' },
  { src: 'assets/img/sketch.svg', alt: 'sketch' },
  { src: 'assets/img/canva.svg', alt: 'canva' },
  { src: 'assets/img/webflow.svg', alt: 'webflow' },
  { src: 'assets/img/softfr.svg', alt: 'softfr' },
  { src: 'assets/img/excel.svg', alt: 'excel' },
];

export const HOVER_SERVICES: HoverServiceItem[] = [
  {
    count: '01.',
    title: 'Brand design',
    description:
      'We build high-performance, scalable websites and apps with modern technology for optimal functionality.',
    features: ['Logo design', 'Graphics design', 'Style guides'],
    revealImage: 'assets/img/service01.webp',
  },
  {
    count: '02.',
    title: 'Visual identity',
    description:
      'We build high-performance, scalable websites and apps with modern technology for optimal functionality.',
    features: ['Integration', 'Colors & fonts', 'Brand guidelines'],
    revealImage: 'assets/img/service02.webp',
  },
  {
    count: '03.',
    title: 'Graphic design',
    description:
      'We build high-performance, scalable websites and apps with modern technology for optimal functionality.',
    features: ['Custom graphics', 'Banner & ad design', 'Print design'],
    revealImage: 'assets/img/service03.webp',
  },
  {
    count: '04.',
    title: 'Development',
    description:
      'We build high-performance, scalable websites and apps with modern technology for optimal functionality.',
    features: ['API integration', 'Performance optimize', 'Maintenance'],
    revealImage: 'assets/img/service04.webp',
  },
];

export const BRANDING_SERVICE_BLOCKS: BrandingServiceBlock[] = [
  {
    count: '/01',
    title: 'Discover and Research',
    description:
      'Transforming your digital presence with comprehensive marketing solutions. Our experts combines innovative strategies with advanced technology.',
    image: 'assets/img/img03.webp',
    tags: ['Brand', 'Marketing', 'Website'],
  },
  {
    count: '/02',
    title: 'Strategy and Development',
    description:
      'Transforming your digital presence with comprehensive marketing solutions. Our experts combines innovative strategies with advanced technology.',
    image: 'assets/img/img04.webp',
    variantClass: 'bg-color',
    tags: ['Brand', 'Marketing', 'Website'],
  },
  {
    count: '/03',
    title: 'Creative and Exection',
    description:
      'Transforming your digital presence with comprehensive marketing solutions. Our experts combines innovative strategies with advanced technology.',
    image: 'assets/img/img05.webp',
    variantClass: 'bg-dark',
    tags: ['Brand', 'Marketing', 'Website'],
  },
];

export const AWARDS_LIST: AwardItem[] = [
  {
    org: 'Design Awards',
    title: 'Honorable Mention',
    year: '2026',
    icon: 'assets/img/icons/3d-icon-1.png',
    delay: '0.2',
  },
  {
    org: 'Awwwards',
    title: '2X Website of the Day',
    year: '2026',
    icon: 'assets/img/icons/3d-icon-2.png',
    delay: '0.3',
  },
  {
    org: 'The Webby Awards',
    title: 'Developer Award',
    year: '2024',
    icon: 'assets/img/icons/3d-icon-3.png',
    delay: '0.4',
  },
  {
    org: 'Interaction Awards',
    title: 'Special Recognition',
    year: '2023',
    icon: 'assets/img/icons/3d-icon-4.png',
    delay: '0.5',
  },
];

export const TESTIMONIALS_DETAILED: TestimonialItem[] = [
  {
    ratingInfo: 'Over 4.5k Rating',
    quote:
      '"They carefully understood our vision and audience, developing a strategy that truly represented our brand. Their innovative campaigns increased engagement, and their expertise was crucial in helping us achieve meaningful results."',
    author: 'Anthony Notson',
    role: 'Marketing Expert',
  },
  {
    ratingInfo: 'Over 4.5k Rating',
    quote:
      '"Collaborating with the team was a fantastic experience. They grasped our goals immediately and turned them into a polished, effective solution that exceeded all expectations."',
    author: 'Charles Morganti',
    role: 'Echocardiographer',
  },
  {
    ratingInfo: 'Over 4.5k Rating',
    quote:
      '"Interacting with their customer service was a refreshing experience. They responded promptly, understood our concerns, and provided solutions that were both practical and thoughtful, leaving us completely satisfied."',
    author: 'Nicholas Bogdan',
    role: 'Brand Strategist',
  },
  {
    ratingInfo: 'Over 4.5k Rating',
    quote:
      '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
    author: 'Oscar Jennings',
    role: 'Creative Director',
  },
  {
    ratingInfo: 'Over 4.5k Rating',
    quote:
      '"This design studio was an exceptional experience. They took the time to deeply understand our brand vision and goals, transforming them into a sleek, functional, and visually striking design that went far expectations. Every element was carefully crafted, reflecting creativity."',
    author: 'Edith G. Valle',
    role: 'Graphic Designer',
  },
  {
    ratingInfo: 'Over 4.5k Rating',
    quote:
      'Their mission is to uplift the brands they believe in with custom-crafted strategies that fuel bold creativity and boundless growth. In the process, we uncovered a fresh level of vibrant, high-quality work that truly makes an impact.',
    author: 'Robert Chamberlin',
    role: 'Frontend Developer',
  },
];

export const TESTIMONIALS_STANDARD: TestimonialItem[] = TESTIMONIALS_DETAILED.map((t) => ({
  ...t,
  quote:
    '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
}));

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Samuel Henry',
    role: 'UX/UI Designer',
    image: 'assets/img/team-5.webp',
    overlayText: 'Creative',
    speed: '1.1',
    delay: '0.2',
  },
  {
    name: 'Anthony Notson',
    role: 'Marketing Expert',
    image: 'assets/img/team-6.webp',
    overlayText: 'Design',
    delay: '0.3',
  },
  {
    name: 'Ryan Shephard',
    role: 'Digital Strategist',
    image: 'assets/img/team-7.webp',
    overlayText: 'Studio',
    speed: '0.9',
    delay: '0.4',
  },
  {
    name: 'Michelle Flores',
    role: 'Quality Assurance',
    image: 'assets/img/team-8.webp',
    overlayText: 'Strategy',
    delay: '0.5',
  },
];

export const SPONSORS: string[] = [
  'assets/img/sponsors/mozilla.svg',
  'assets/img/sponsors/envato.svg',
  'assets/img/sponsors/behance.svg',
  'assets/img/sponsors/udemy.svg',
  'assets/img/sponsors/codeninja.svg',
  'assets/img/sponsors/angular.svg',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    image: 'assets/img/post-1.webp',
    category: 'Business',
    author: 'Félix Mitchel',
    date: '01.01.2026',
    title: 'All the greatest ideas come unexpectedly brilliant',
    cardSizeClass: 'medium',
    delay: '0.2',
  },
  {
    image: 'assets/img/post-2.webp',
    category: 'Startup',
    author: 'Félix Mitchel',
    date: '01.01.2026',
    title: 'Ultimate next-level art called intelligent mastery',
    cardSizeClass: 'big',
    delay: '0.3',
  },
  {
    image: 'assets/img/post-3.webp',
    category: 'Finance',
    author: 'Félix Mitchel',
    date: '01.01.2026',
    title: 'The actual history of machine intelligence evolution',
    cardSizeClass: 'small',
    delay: '0.4',
  },
];

export const PERSONAL_PORTFOLIO_WORKS: PortfolioWorkItem[] = [
  {
    image: 'assets/img/portfolio-1.webp',
    title: 'Creative Design',
    category: 'Brand visibility',
    year: '2026',
    itemClass: 'portfolio-item square',
  },
  {
    image: 'assets/img/portfolio-2.webp',
    title: 'Digital Marketing',
    category: 'Creation trend',
    year: '2026',
    itemClass: 'portfolio-item',
  },
  {
    image: 'assets/img/portfolio-3.webp',
    title: 'Brand Campaign',
    category: 'Urban design',
    year: '2026',
    itemClass: 'portfolio-item medium',
  },
  {
    image: 'assets/img/portfolio-4.webp',
    title: 'Visionary Reach',
    category: 'Art direction',
    year: '2026',
    itemClass: 'portfolio-item square ml-auto',
  },
];

export const BRANDING_AGENCY_WORKS: PortfolioWorkItem[] = [
  {
    image: 'assets/img/portfolio-1.webp',
    title: 'Digital Marketing',
    category: 'Creation trend',
    year: '2026',
    colClass: 'col-lg-6',
    delay: '0.2',
  },
  {
    image: 'assets/img/portfolio-2.webp',
    title: 'Brand Campaign',
    category: 'Urban design',
    year: '2026',
    colClass: 'col-lg-6',
    delay: '0.3',
  },
  {
    image: 'assets/img/portfolio-6.webp',
    title: 'Visionary Reach',
    category: 'Art direction',
    year: '2026',
    colClass: 'col-lg-12',
    thumbClass: 'full-view',
    delay: '0.4',
  },
  {
    image: 'assets/img/portfolio-5.webp',
    title: 'Creative Design',
    category: 'Brand visibility',
    year: '2026',
    colClass: 'col-lg-6',
    delay: '0.5',
  },
  {
    image: 'assets/img/portfolio-7.webp',
    title: 'Interactive Concept',
    category: 'Creative studio',
    year: '2026',
    colClass: 'col-lg-6',
    delay: '0.6',
  },
];

export const DESIGN_STUDIO_MARQUEE_IMAGES: string[] = [
  'assets/img/portfolio-1.webp',
  'assets/img/portfolio-2.webp',
  'assets/img/portfolio-3.webp',
  'assets/img/portfolio-4.webp',
  'assets/img/portfolio-5.webp',
  'assets/img/portfolio-6.webp',
  'assets/img/portfolio-7.webp',
];

export const IMAGE_TRAIL_IMAGES: string[] = [
  'assets/img/image-trail/1.png',
  'assets/img/image-trail/2.png',
  'assets/img/image-trail/3.png',
  'assets/img/image-trail/4.png',
  'assets/img/image-trail/5.png',
  'assets/img/image-trail/6.png',
  'assets/img/image-trail/7.png',
  'assets/img/image-trail/8.png',
  'assets/img/image-trail/9.png',
  'assets/img/image-trail/10.png',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'One',
    question: 'What services do you offer?',
    answer:
      'We provide a full range of digital marketing services including social media marketing, branding, content creation, paid advertising, SEO, and website development. Effective marketing increases your brand visibility, attracts the right audience and customers.',
  },
  {
    id: 'Two',
    question: 'How can marketing help my business grow?',
    answer:
      'We provide a full range of digital marketing services including social media marketing, branding, content creation, paid advertising, SEO, and website development. Effective marketing increases your brand visibility, attracts the right audience and customers.',
  },
  {
    id: 'Three',
    question: 'Do you offer customized plans?',
    answer:
      'We provide a full range of digital marketing services including social media marketing, branding, content creation, paid advertising, SEO, and website development. Effective marketing increases your brand visibility, attracts the right audience and customers.',
  },
  {
    id: 'Four',
    question: 'How long does it take to see marketing results?',
    answer:
      'We provide a full range of digital marketing services including social media marketing, branding, content creation, paid advertising, SEO, and website development. Effective marketing increases your brand visibility, attracts the right audience and customers.',
  },
  {
    id: 'Five',
    question: 'Do you offer monthly packages?',
    answer:
      'We provide a full range of digital marketing services including social media marketing, branding, content creation, paid advertising, SEO, and website development. Effective marketing increases your brand visibility, attracts the right audience and customers.',
  },
];
