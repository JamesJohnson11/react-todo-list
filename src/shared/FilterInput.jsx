import { Search, X } from "lucide-react";

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className="relative w-full lg:max-w-xs">
      <label htmlFor="filterInput" className="sr-only">
        Search todos:
      </label>
      <Search
        size={18}
        className="pointer-events-none absolute
                   left-3 top-1/2 -translate-y-1/2
                   text-slate-400"
      />
      <input
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(e) => onFilterChange(e.target.value)}
        placeholder="Search by title..."
        className="form-input pl-10 pr-10"
      />
      {filterTerm && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onFilterChange("")}
          className="absolute right-3 top-1/2
                     -translate-y-1/2 text-slate-400
                     hover:text-slate-700"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}

export default FilterInput;
