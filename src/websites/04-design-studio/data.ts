import type {
  AwardItem,
  BlogPost,
  HoverServiceItem,
  TeamMember,
  TestimonialItem,
} from '../../shared/types/content';

export const DESIGN_STUDIO_DATA = {
  pageTitle: 'Aurax - Design Studio',
  hero: {
    line1: 'creative',
    line2: 'studio',
    crystalImage: 'assets/img/cristal.png',
    socials: ['fb', 'tw', 'ig'],
    trailImages: [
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
    ],
  },
  about: {
    heading: 'We provide brilliant idea to grow the startup — agency with your sharp brand.',
    paragraphs: [
      'We go beyond design—we build meaningful experiences that truly resonate. Our team of creative designers, strategic thinkers, and innovators work together to turn ideas into impact.',
      'Transforming your digital presence with comprehensive marketing solutions. Our experts combines innovative strategies with advanced technology.',
    ],
    ctaLabel: 'Explore More',
    leftImage: 'assets/img/img05.webp',
    rightImage: 'assets/img/img03.webp',
    statNumber: '17',
    statSuffix: 'm',
    statDescription: 'We helped to get companies with $17M+ funding...',
  },
  bannerImage: 'assets/img/img04.webp',
  services: [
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
  ] as HoverServiceItem[],
  marqueeHeading: 'Portfolios',
  marqueeImages: [
    'assets/img/portfolio-1.webp',
    'assets/img/portfolio-2.webp',
    'assets/img/portfolio-3.webp',
    'assets/img/portfolio-4.webp',
    'assets/img/portfolio-5.webp',
    'assets/img/portfolio-6.webp',
    'assets/img/portfolio-7.webp',
  ],
  zoomText:
    'Driven by unique thinking, we deliver creative, high-quality solutions that simplify complexity...',
  team: {
    subHeading: 'Our creative team',
    heading: 'Meet our dedicated team behind every masterpiece!',
    members: [
      {
        name: 'Samuel Henry',
        role: 'UX/UI Designer',
        image: 'assets/img/team-5.webp',
        overlayText: 'Creative',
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
        delay: '0.4',
      },
      {
        name: 'Michelle Flores',
        role: 'Quality Assurance',
        image: 'assets/img/team-8.webp',
        overlayText: 'Strategy',
        delay: '0.5',
      },
    ] as TeamMember[],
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
  testimonialsHeadingLine1: 'Real stories from our',
  testimonialsHeadingLine2: 'happy clients!',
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
  sponsors: [
    'assets/img/sponsors/mozilla.svg',
    'assets/img/sponsors/envato.svg',
    'assets/img/sponsors/behance.svg',
    'assets/img/sponsors/udemy.svg',
    'assets/img/sponsors/codeninja.svg',
    'assets/img/sponsors/angular.svg',
  ],
  blog: {
    subHeading: 'Recent insights',
    posts: [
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
    ] as BlogPost[],
  },
  cta: {
    buttonLabel: 'Get in touch',
  },
  footer: {
    logoDark: 'assets/img/logo-dark.png',
    aboutText:
      'We are a creative studio that specializes in providing high-quality design and branding solutions.',
    address: '3770 Hidden Meadow Drive Venturia, ND 58489',
    phoneDisplay: '+2 456 34324 45',
    phoneHref: 'tel:7045550127',
    email: 'aurax@example.com',
  },
};
