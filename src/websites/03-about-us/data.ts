import type { BlogPost, TeamMember, TestimonialItem } from '../../shared/types/content';

export const ABOUT_US_DATA = {
  pageTitle: 'Aurax - About',
  header: {
    eyebrow: 'About us',
  },
  editorialImage: 'assets/img/img01.webp',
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
  team: {
    ctaLabel: 'Join our team',
    members: [
      {
        name: 'Samuel Henry',
        role: 'UX/UI Designer',
        image: 'assets/img/team-5.webp',
        speed: '1.1',
        delay: '0.2',
      },
      {
        name: 'Anthony Notson',
        role: 'Marketing Expert',
        image: 'assets/img/team-6.webp',
        delay: '0.3',
      },
      {
        name: 'Ryan Shephard',
        role: 'Digital Strategist',
        image: 'assets/img/team-7.webp',
        speed: '0.9',
        delay: '0.4',
      },
      {
        name: 'Michelle Flores',
        role: 'Quality Assurance',
        image: 'assets/img/team-8.webp',
        delay: '0.5',
      },
    ] as TeamMember[],
  },
  scaleUpImage: 'assets/img/img02.webp',
  testimonialsHeadingLine1: 'Real stories from our',
  testimonialsHeadingLine2: 'happy clients!',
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
  sponsors: [
    'assets/img/sponsors/mozilla.svg',
    'assets/img/sponsors/envato.svg',
    'assets/img/sponsors/behance.svg',
    'assets/img/sponsors/udemy.svg',
    'assets/img/sponsors/codeninja.svg',
    'assets/img/sponsors/angular.svg',
  ],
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
