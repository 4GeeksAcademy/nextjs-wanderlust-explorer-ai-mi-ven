export const EXPERIENCE_CATEGORIES = [
  "Adventure",
  "Culture",
  "Food",
  "Nature",
  "Wellness",
] as const;

export type ExperienceCategory = (typeof EXPERIENCE_CATEGORIES)[number];

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: ExperienceCategory;
  city: string;
  country: string;
  price: number;
  rating: number;
  imageUrl: string;
}
