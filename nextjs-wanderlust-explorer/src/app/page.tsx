import Link from "next/link";

export default function Home() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[color:var(--surface)] p-8 shadow-sm sm:p-12">
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-200/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-amber-200/70 blur-3xl" />

      <div className="relative mx-auto flex max-w-3xl flex-col gap-8">
        <p className="w-fit rounded-full border border-cyan-700/30 bg-cyan-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-900">
          Wanderlust Explorer
        </p>

        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Explore 100 generated travel experiences in one intelligent interface
        </h1>

        <p className="max-w-2xl text-lg leading-8 text-slate-700">
          Search by title, stack category and destination filters, sync state with
          URL parameters, and keep your favorite experiences in session while you
          navigate across routes.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/experiences"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Open Explorer
          </Link>
          <Link
            href="/favorites"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            View Favorites
          </Link>
        </div>
      </div>
    </section>
  );
}
