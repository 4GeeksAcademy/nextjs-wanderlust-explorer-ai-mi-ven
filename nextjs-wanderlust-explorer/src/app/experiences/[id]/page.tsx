import Link from "next/link";
import { notFound } from "next/navigation";
import { getExperienceById } from "@/data/experiences";
import { ExperienceImage } from "@/components/ExperienceImage";

interface ExperienceDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function ExperienceDetailsPage({
  params,
}: ExperienceDetailsPageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);

  if (!experience) {
    notFound();
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <Link
        href="/experiences"
        className="inline-flex w-fit rounded-lg border border-cyan-700 px-3 py-1.5 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50"
      >
        Back to explorer
      </Link>

      <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative h-64 w-full">
          <ExperienceImage
            src={experience.imageUrl}
            alt={experience.title}
            category={experience.category}
            sizes="100vw"
            priority
          />
        </div>

        <div className="space-y-4 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan-700">
            {experience.category}
          </p>
          <h1 className="text-3xl font-black tracking-tight text-slate-950">
            {experience.title}
          </h1>
          <p className="text-sm text-slate-700">
            {experience.city}, {experience.country}
          </p>
          <p className="text-base leading-7 text-slate-800">{experience.description}</p>

          <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-100 p-4 text-sm text-slate-800">
            <div>
              <dt className="font-semibold">Price</dt>
              <dd>${experience.price}</dd>
            </div>
            <div>
              <dt className="font-semibold">Rating</dt>
              <dd>{experience.rating.toFixed(1)}</dd>
            </div>
            <div>
              <dt className="font-semibold">ID</dt>
              <dd>{experience.id}</dd>
            </div>
            <div>
              <dt className="font-semibold">Destination</dt>
              <dd>
                {experience.city}, {experience.country}
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  );
}
