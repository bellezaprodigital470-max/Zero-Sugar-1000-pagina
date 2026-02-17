
export enum SectionId {
  HERO = 'hero',
  PAIN = 'pain',
  SOLUTION = 'solution',
  OFFER = 'offer',
  BONUSES = 'bonuses',
  PRICING = 'pricing',
  TESTIMONIALS = 'testimonials'
}

export interface Testimony {
  id: string;
  name: string;
  age: number;
  message: string;
  results: string;
  image: string;
}

export interface Bonus {
  id: string;
  title: string;
  description: string;
  value: string;
  icon: string;
}
