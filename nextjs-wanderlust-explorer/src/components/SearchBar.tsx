interface SearchBarProps {
  value: string;
  onChange: (nextValue: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="flex w-full flex-col gap-2">
      <span className="text-sm font-semibold text-slate-700">Search by title</span>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Try: Journey 012"
        className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none ring-cyan-500 transition focus:ring-2"
      />
    </label>
  );
}
