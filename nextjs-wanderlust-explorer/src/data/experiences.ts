import {
  EXPERIENCE_CATEGORIES,
  type Experience,
  type ExperienceCategory,
} from "@/types/experience";

const DESTINATION_SEEDS = [
  { city: "Kyoto", country: "Japan" },
  { city: "Lisbon", country: "Portugal" },
  { city: "Cusco", country: "Peru" },
  { city: "Marrakech", country: "Morocco" },
  { city: "Reykjavik", country: "Iceland" },
  { city: "Queenstown", country: "New Zealand" },
  { city: "Seville", country: "Spain" },
  { city: "Bergen", country: "Norway" },
  { city: "Chiang Mai", country: "Thailand" },
  { city: "Cartagena", country: "Colombia" },
  { city: "Dubrovnik", country: "Croatia" },
  { city: "Valletta", country: "Malta" },
  { city: "Hanoi", country: "Vietnam" },
  { city: "Cape Town", country: "South Africa" },
  { city: "Tallinn", country: "Estonia" },
  { city: "Istanbul", country: "Turkey" },
  { city: "Edinburgh", country: "Scotland" },
  { city: "Sapporo", country: "Japan" },
  { city: "Oaxaca", country: "Mexico" },
  { city: "Ljubljana", country: "Slovenia" },
] as const;

const CATEGORY_TITLE_PREFIX: Record<ExperienceCategory, string> = {
  Adventure: "Trailblazer",
  Culture: "Heritage",
  Food: "Flavor",
  Nature: "Wildscape",
  Wellness: "Balance",
};

function formatIndex(index: number): string {
  return String(index + 1).padStart(3, "0");
}

function buildDescription(
  category: ExperienceCategory,
  city: string,
  country: string,
  index: number,
): string {
  const duration = 2 + (index % 5);
  return `${category} route through ${city}, ${country} with curated local hosts, small groups, and a ${duration}-day flow designed for travelers who want immersive moments.`;
}

function toImageTag(value: string): string {
  return encodeURIComponent(value.trim().toLowerCase());
}

export const EXPERIENCES: Experience[] = DESTINATION_SEEDS.flatMap(
  (destination, destinationIndex) => {
    return EXPERIENCE_CATEGORIES.map((category, categoryIndex) => {
      const absoluteIndex =
        destinationIndex * EXPERIENCE_CATEGORIES.length + categoryIndex;

      return {
        id: `exp-${formatIndex(absoluteIndex)}`,
        title: `${CATEGORY_TITLE_PREFIX[category]} Journey ${formatIndex(absoluteIndex)} in ${destination.city}`,
        description: buildDescription(
          category,
          destination.city,
          destination.country,
          absoluteIndex,
        ),
        category,
        city: destination.city,
        country: destination.country,
        price: 85 + ((destinationIndex * 37 + categoryIndex * 23) % 360),
        rating: Number((3.8 + ((absoluteIndex % 13) * 0.1)).toFixed(1)),
        imageUrl: `https://loremflickr.com/1200/800/${toImageTag(destination.city)},${toImageTag(destination.country)},${toImageTag(category)},travel?lock=${absoluteIndex + 1}`,
      } satisfies Experience;
    });
  },
);

export const EXPERIENCE_COUNT = EXPERIENCES.length;

export const DESTINATION_FILTER_OPTIONS = Array.from(
  new Set([
    ...DESTINATION_SEEDS.map((item) => item.city),
    ...DESTINATION_SEEDS.map((item) => item.country),
  ]),
).sort((a, b) => a.localeCompare(b));

export function getExperienceById(id: string): Experience | undefined {
  return EXPERIENCES.find((experience) => experience.id === id);
}
