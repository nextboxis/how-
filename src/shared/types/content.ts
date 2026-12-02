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
  overlayText?: string;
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
