export interface NavItem {
  label: string;
  path: string;
}

export interface Program {
  id: string;
  title: string;
  tagline: string;
  description: string;
  audience: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface PhilosophyPillar {
  title: string;
  description: string;
  iconName: string;
}