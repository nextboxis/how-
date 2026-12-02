import type {
  AwardItem,
  HoverServiceItem,
  PortfolioWorkItem,
  SkillCapsule,
  TestimonialItem,
} from '../../shared/types/content';

export const PERSONAL_PORTFOLIO_DATA = {
  pageTitle: 'Aurax - Personal Portfolio',
  hero: {
    firstName: 'Antonio',
    lastName: 'notson',
    availabilityBadge: 'Available for freelance',
    portraitImage: 'assets/img/hero-personal-portfolio-men.webp',
    ctaText: 'Hire me now',
    socials: ['fb', 'tw', 'ig'],
  },
  about: {
    subHeading: 'Some words about me',
    statement:
      'I design impactful digital experiences using a user-centered, iterative process— beginning with research and ideation, then shaping insights into intuitive wireframes and polished high-fidelity prototypes..',
  },
  capsules: [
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
  ] as SkillCapsule[],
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
  videoSrc: 'assets/img/video.mp4',
  zoomText:
    'Driven by unique thinking, we deliver creative, high-quality solutions that simplify complexity...',
  selectedWorksHeading: 'Selected Works',
  works: [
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
  ] as PortfolioWorkItem[],
  testimonialsHeadingLine1: 'Real stories from our',
  testimonialsHeadingLine2: 'happy clients!',
  testimonialsSubtitle:
    'Our main digital process begins with comprehensive analysis of your brand and market.',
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
  contact: {
    phoneDisplay: '+2 456 34324 45',
    phoneHref: 'tel:7045550127',
    email: 'aurax@example.com',
    handImage: 'assets/img/contact-hand.png',
    glowLeft: 'assets/img/glow-4.png',
    glowRight: 'assets/img/glow-3.png',
    subHeading: 'Get in touch',
    submitLabel: 'Send Massage',
  },
  footer: {
    badge: 'Available for freelance work',
    emailDisplay: 'hello@yourbrand',
    emailHref: 'mailto:hello@yourbrand.com',
    ctaLabel: 'Hire Me',
  },
};
