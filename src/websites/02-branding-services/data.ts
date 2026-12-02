import type {
  BlogPost,
  BrandingServiceBlock,
  TestimonialItem,
} from '../../shared/types/content';

export const BRANDING_SERVICES_DATA = {
  pageTitle: 'Aurax - Services',
  header: {
    eyebrow: 'Branding services',
    arrowImage: 'assets/img/arrow-dark.svg',
  },
  scrollerText: 'Recognition That Drives Our Passion',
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
  testimonialsHeadingLine1: 'Trusted by 14,000+',
  testimonialsHeadingLine2: 'customers',
  testimonials: [
    {
      ratingInfo: 'Over 4.5k Rating',
      quote:
        '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
      author: 'Anthony Notson',
      role: 'Marketing Expert',
    },
    {
      ratingInfo: 'Over 4.5k Rating',
      quote:
        '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
      author: 'Charles Morganti',
      role: 'Echocardiographer',
    },
    {
      ratingInfo: 'Over 4.5k Rating',
      quote:
        '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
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
        '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
      author: 'Edith G. Valle',
      role: 'Graphic Designer',
    },
    {
      ratingInfo: 'Over 4.5k Rating',
      quote:
        '"Using this app has been a fantastic experience. It’s user-friendly, reliable, and packed with features that made our daily tasks smoother and more efficient."',
      author: 'Robert Chamberlin',
      role: 'Frontend Developer',
    },
  ] as TestimonialItem[],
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
  footer: {
    address: '3770 Hidden Meadow Drive Venturia, ND 58489',
    phoneDisplay: '+2 456 34324 45',
    phoneHref: 'tel:7045550127',
    email: 'aurax@example.com',
    logoLight: 'assets/img/logo-light.png',
  },
};
