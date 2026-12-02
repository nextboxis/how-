import type {
  AwardItem,
  BlogPost,
  BrandingServiceBlock,
  FaqItem,
  PortfolioWorkItem,
  TestimonialItem,
} from '../../shared/types/content';

export const BRANDING_AGENCY_DATA = {
  pageTitle: 'Aurax - Branding Agency',
  hero: {
    line1: 'strategy',
    line2: 'branding design',
    line3: 'impact',
    starImage: 'assets/img/star-of-life.svg',
    socials: ['fb', 'tw', 'ig'],
  },
  videoSrc: 'assets/img/video.mp4',
  agencyAbout: {
    shapeImage: 'assets/img/abstract-shape-1.png',
    subHeading: 'About our agency',
    heading: 'We provide brilliant idea to grow the startup — agency with your sharp brand.',
    avatars: [
      'assets/img/comment-1.webp',
      'assets/img/comment-2.webp',
      'assets/img/comment-3.webp',
      'assets/img/comment-4.webp',
    ],
    description:
      'Transforming your digital presence with comprehensive marketing solutions. Our experts combines innovative strategies with advanced technology.',
    ctaLabel: 'Explore More',
  },
  servicesScrollerText: 'Recognition That Drives Our Passion',
  serviceBlocks: [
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
  ] as BrandingServiceBlock[],
  portfolio: {
    subHeading: 'Recent works',
    heading: 'Born from deep passion, built with true purpose!',
    ctaLabel: 'Browse all portfolios',
    works: [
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
    ] as PortfolioWorkItem[],
  },
  statement: {
    glowImage: 'assets/img/glow-2.png',
    heading:
      'Crafting exceptional digital experiences through design and development since year 2017.',
    primaryCta: 'More about us',
    secondaryCta: 'Lets get started',
    fullBleedImage: 'assets/img/img06.webp',
  },
  awardsScrollerText: 'Awards That Reflect Our Dedication',
  awards: [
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
  ] as AwardItem[],
  testimonialsHeadingLine1: 'What they say',
  testimonialsHeadingLine2: 'about us!',
  testimonials: [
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
  ] as TestimonialItem[],
  faq: {
    glowLeft: 'assets/img/glow-4.png',
    glowRight: 'assets/img/glow-3.png',
    items: [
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
    ] as FaqItem[],
  },
  blog: {
    intro:
      'Our main digital process begins with comprehensive analysis of your brand and creative market.',
    ctaLabel: 'View all articles',
    posts: [
      {
        image: 'assets/img/post-1.webp',
        category: 'Business',
        author: 'Félix Mitchel',
        date: '01.01.2026',
        title: 'All the greatest ideas come unexpectedly brilliant',
        cardSizeClass: '',
        delay: '0.2',
      },
      {
        image: 'assets/img/post-2.webp',
        category: 'Startup',
        author: 'Félix Mitchel',
        date: '01.01.2026',
        title: 'Ultimate next-level art called intelligent mastery',
        cardSizeClass: '',
        delay: '0.3',
      },
      {
        image: 'assets/img/post-3.webp',
        category: 'Finance',
        author: 'Félix Mitchel',
        date: '01.01.2026',
        title: 'The actual history of machine intelligence evolution',
        cardSizeClass: '',
        delay: '0.4',
      },
    ] as BlogPost[],
  },
  footer: {
    logoDark: 'assets/img/logo-dark.png',
  },
};
