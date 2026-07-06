export default function ProfilePage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan-700">
        Traveler Profile
      </p>
      <h1 className="text-3xl font-black tracking-tight text-slate-950">
        Build your next adventure style
      </h1>
      <p className="text-base leading-7 text-slate-700">
        This profile section is a lightweight planning hub where travelers can
        define interests, pace, and destination preferences before exploring
        new experiences.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl bg-slate-100 p-4">
          <h2 className="font-bold text-slate-900">Interests</h2>
          <p className="mt-1 text-sm text-slate-700">Food, nature, and local culture.</p>
        </article>
        <article className="rounded-2xl bg-slate-100 p-4">
          <h2 className="font-bold text-slate-900">Trip Pace</h2>
          <p className="mt-1 text-sm text-slate-700">Balanced tempo with room for discovery.</p>
        </article>
        <article className="rounded-2xl bg-slate-100 p-4">
          <h2 className="font-bold text-slate-900">Budget Window</h2>
          <p className="mt-1 text-sm text-slate-700">Flexible, value-first decisions.</p>
        </article>
      </div>
    </section>
  );
}
