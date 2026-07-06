"use client";

import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";
import { ExperienceImage } from "@/components/ExperienceImage";
import type { Experience } from "@/types/experience";

interface ExperienceCardProps {
  experience: Experience;
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(experience.id);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative h-44 w-full">
        <ExperienceImage
          src={experience.imageUrl}
          alt={experience.title}
          category={experience.category}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-700">
              {experience.category}
            </p>
            <h3 className="text-lg font-bold text-slate-900">{experience.title}</h3>
            <p className="text-sm text-slate-600">
              {experience.city}, {experience.country}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(experience.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              favorite
                ? "bg-amber-200 text-amber-950"
                : "bg-slate-200 text-slate-700 hover:bg-slate-300"
            }`}
          >
            {favorite ? "Saved" : "Save"}
          </button>
        </div>
        <p className="line-clamp-2 text-sm text-slate-700">{experience.description}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-900">${experience.price}</span>
          <span className="text-slate-700">Rating {experience.rating.toFixed(1)}</span>
        </div>
        <Link
          href={`/experiences/${experience.id}`}
          className="inline-flex rounded-lg border border-cyan-700 px-3 py-1.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
