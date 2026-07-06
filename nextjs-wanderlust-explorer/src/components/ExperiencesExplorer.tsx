"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ExperienceCard } from "@/components/ExperienceCard";
import { FilterBar } from "@/components/FilterBar";
import { SearchBar } from "@/components/SearchBar";
import {
  DESTINATION_FILTER_OPTIONS,
  EXPERIENCE_COUNT,
  EXPERIENCES,
} from "@/data/experiences";
import { useExperiences } from "@/hooks/useExperiences";

function normalizeParam(value: string | null): string {
  return value && value.length > 0 ? value : "all";
}

export function ExperiencesExplorer() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const search = searchParams.get("search") ?? "";
  const category = normalizeParam(searchParams.get("category"));
  const destination = normalizeParam(searchParams.get("destination"));

  const updateParams = useCallback(
    (updates: Record<string, string>) => {
      const next = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === "all") {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      });

      const nextQuery = next.toString();
      const target = nextQuery ? `${pathname}?${nextQuery}` : pathname;
      router.replace(target, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  const filteredExperiences = useExperiences(EXPERIENCES, {
    search,
    category,
    destination,
  });

  const subtitle = useMemo(() => {
    return `${filteredExperiences.length} of ${EXPERIENCE_COUNT} experiences`;
  }, [filteredExperiences.length]);

  return (
    <section className="space-y-6">
      <header className="rounded-3xl bg-[color:var(--surface)] p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan-700">
          Experience Explorer
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
          Discover 100 curated travel experiences
        </h1>
        <p className="mt-2 text-sm text-slate-700">{subtitle}</p>
      </header>

      <div className="grid gap-4">
        <SearchBar
          value={search}
          onChange={(value) => updateParams({ search: value.trim() })}
        />
        <FilterBar
          selectedCategory={category}
          selectedDestination={destination}
          destinationOptions={DESTINATION_FILTER_OPTIONS}
          onCategoryChange={(value) => updateParams({ category: value })}
          onDestinationChange={(value) => updateParams({ destination: value })}
          onClear={() => {
            updateParams({
              search: "",
              category: "all",
              destination: "all",
            });
          }}
        />
      </div>

      {filteredExperiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-700">
          No results found. Try a broader search or clear filters.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredExperiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </section>
  );
}
