"use client";

import { ExperienceCard } from "@/components/ExperienceCard";
import { useFavorites } from "@/context/FavoritesContext";
import { EXPERIENCES } from "@/data/experiences";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const favoriteExperiences = EXPERIENCES.filter((experience) =>
    favorites.includes(experience.id),
  );

  return (
    <section className="space-y-6">
      <header className="rounded-3xl bg-[color:var(--surface)] p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan-700">
          Favorites
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
          Your saved experiences
        </h1>
        <p className="mt-2 text-sm text-slate-700">
          {favoriteExperiences.length} saved experiences in this session.
        </p>
      </header>

      {favoriteExperiences.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-700">
          No favorites yet. Open the explorer and save experiences you like.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteExperiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      )}
    </section>
  );
}
