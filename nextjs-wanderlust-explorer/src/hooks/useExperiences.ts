import { useMemo } from "react";
import type { Experience, ExperienceCategory } from "@/types/experience";

interface ExperienceFilters {
  search: string;
  category: string;
  destination: string;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function useExperiences(
  experiences: Experience[],
  filters: ExperienceFilters,
): Experience[] {
  return useMemo(() => {
    const searchTerm = filters.search.trim();

    let titleMatcher: RegExp | null = null;
    if (searchTerm.length > 0) {
      try {
        titleMatcher = new RegExp(searchTerm, "i");
      } catch {
        titleMatcher = new RegExp(escapeRegex(searchTerm), "i");
      }
    }

    return experiences.filter((experience) => {
      const searchMatch = titleMatcher
        ? titleMatcher.test(experience.title)
        : true;

      const categoryMatch =
        filters.category === "all"
          ? true
          : experience.category === (filters.category as ExperienceCategory);

      const destinationMatch =
        filters.destination === "all"
          ? true
          : experience.city === filters.destination ||
            experience.country === filters.destination;

      return searchMatch && categoryMatch && destinationMatch;
    });
  }, [
    experiences,
    filters.search,
    filters.category,
    filters.destination,
  ]);
}
