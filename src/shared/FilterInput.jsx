import { Search, X } from "lucide-react";
import { MAX_SEARCH_LENGTH } from "../utils/filterValidation.js";

function FilterInput({ filterTerm, onFilterChange }) {
  return (
    <div className="relative w-full lg:max-w-xs">
      <label htmlFor="filterInput" className="sr-only">
        Search todos:
      </label>
      <Search
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute
                   left-3 top-1/2
                   -translate-y-1/2
                   text-slate-600"
      />
      <input
        id="filterInput"
        type="text"
        value={filterTerm}
        onChange={(e) => onFilterChange(e.target.value)}
        maxLength={MAX_SEARCH_LENGTH}
        placeholder="Search by title..."
        className="form-input h-11 pl-10 pr-12"
      />
      {filterTerm && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onFilterChange("")}
          className="absolute right-0 top-1/2
                     flex h-11 w-11
                     -translate-y-1/2
                     items-center justify-center
                     rounded-lg text-slate-600
                     hover:text-primary-700
                     focus-visible:outline-2
                     focus-visible:outline-primary-700"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default FilterInput;
