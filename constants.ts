import { NavItem, Program, PhilosophyPillar, Testimonial } from './types';

// Brand Colors
export const COLORS = {
  primary: '#2E3144', // Deep Indigo Slate
  secondary: '#F5A623', // Golden Apricot
  background: '#F8F6F2', // Bone White
  accent1: '#D9856A', // Soft Clay Rose
  accent2: '#A3B9A4', // Misty Sage
  accent3: '#020035', // Midnight Blue
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Tools', path: '/tools' },
  { label: 'Contact', path: '/contact' },
];

export const PILLARS: PhilosophyPillar[] = [
  {
    title: 'Clarity',
    description: 'Cut through the noise to understand who you are now and what you truly want.',
    iconName: 'Eye',
  },
  {
    title: 'Purpose',
    description: 'Reconnect with your "why" to drive meaningful action in your next chapter.',
    iconName: 'Compass',
  },
  {
    title: 'Momentum',
    description: 'Transform insights into tangible progress through structured guidance.',
    iconName: 'TrendingUp',
  },
  {
    title: 'Legacy',
    description: 'Build something that lasts, impacting your life and those around you.',
    iconName: 'Award',
  },
];

export const PROGRAMS: Program[] = [
  {
    id: 'foundations',
    title: 'The Next Chapter Foundations',
    tagline: 'Build the base for your future.',
    description: 'A structured introduction to life design principles to get you started.',
    audience: 'Those seeking initial direction.',
    image: 'https://picsum.photos/800/600?random=101',
  },
  {
    id: 'journey',
    title: 'The Next Chapter Journey',
    tagline: 'Our Flagship Experience.',
    description: 'A comprehensive transformative program designed to completely redesign your life path.',
    audience: 'Midlife professionals ready for deep change.',
    image: 'https://picsum.photos/800/600?random=102',
  },
  {
    id: 'private',
    title: 'The Next Chapter Private Journey',
    tagline: 'Exclusive 1:1 Coaching.',
    description: 'Personalized, high-touch coaching for accelerated results and privacy.',
    audience: 'Executives and leaders.',
    image: 'https://picsum.photos/800/600?random=103',
  },
  {
    id: 'intensive',
    title: 'The Next Chapter Intensive',
    tagline: 'Rapid Transformation.',
    description: 'A deep-dive weekend or short-term sprint to break through specific blocks.',
    audience: 'Time-constrained achievers.',
    image: 'https://picsum.photos/800/600?random=104',
  },
  {
    id: 'voyage',
    title: 'The Next Chapter Voyage',
    tagline: 'Immersive Retreats.',
    description: 'Destination-based experiences combining coaching with nature and exploration.',
    audience: 'Those seeking adventure and clarity.',
    image: 'https://picsum.photos/800/600?random=105',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "I was successful but stuck. Next Chapter by Design helped me find a new sense of mission that I thought was lost forever.",
    author: "Sarah J.",
    role: "Marketing Executive"
  },
  {
    id: '2',
    quote: "The Clarity I gained from Stephen's coaching is invaluable. It's not just business coaching; it's whole-life architecture.",
    author: "Michael T.",
    role: "Founder & CEO"
  },
  {
    id: '3',
    quote: "Professional, warm, and deeply transformative. The framework provided exactly the momentum I needed.",
    author: "Elena R.",
    role: "Physician"
  }
];