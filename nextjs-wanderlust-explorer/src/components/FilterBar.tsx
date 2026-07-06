import { EXPERIENCE_CATEGORIES } from "@/types/experience";

interface FilterBarProps {
  selectedCategory: string;
  selectedDestination: string;
  destinationOptions: string[];
  onCategoryChange: (nextCategory: string) => void;
  onDestinationChange: (nextDestination: string) => void;
  onClear: () => void;
}

export function FilterBar({
  selectedCategory,
  selectedDestination,
  destinationOptions,
  onCategoryChange,
  onDestinationChange,
  onClear,
}: FilterBarProps) {
  return (
    <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-slate-700">Category</span>
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none ring-cyan-500 transition focus:ring-2"
        >
          <option value="all">All categories</option>
          {EXPERIENCE_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-slate-700">Destination</span>
        <select
          value={selectedDestination}
          onChange={(event) => onDestinationChange(event.target.value)}
          className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none ring-cyan-500 transition focus:ring-2"
        >
          <option value="all">All destinations</option>
          {destinationOptions.map((destination) => (
            <option key={destination} value={destination}>
              {destination}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-end">
        <button
          type="button"
          onClick={onClear}
          className="h-11 w-full rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}
