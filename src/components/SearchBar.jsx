import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, onClear }) {
  return (
    <label className="flex items-center gap-3 rounded-full border border-black/10 bg-[#F8F5EE] px-4 py-3 shadow-sm">
      <Search className="h-4 w-4 text-blue" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar por título, descripción o ID"
        className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
      />
      {value ? (
        <button type="button" onClick={onClear} className="text-ink/60 transition hover:text-blue">
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </label>
  );
}
