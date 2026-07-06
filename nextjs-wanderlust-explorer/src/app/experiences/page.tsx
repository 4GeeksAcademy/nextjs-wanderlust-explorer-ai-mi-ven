import { Suspense } from "react";
import { ExperiencesExplorer } from "@/components/ExperiencesExplorer";

export default function ExperiencesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-700">
          Loading explorer...
        </div>
      }
    >
      <ExperiencesExplorer />
    </Suspense>
  );
}
