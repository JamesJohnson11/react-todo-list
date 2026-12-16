import { useSearchParams } from "react-router";
import { statusFilterSchema } from "../utils/filterValidation.js";

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = statusFilterSchema
    .catch("all")
    .parse(searchParams.get("status") ?? "all");

  const handleStatusChange = (status) => {
    const result = statusFilterSchema.safeParse(status);
    if (!result.success) return;

    const nextParams = new URLSearchParams(searchParams);

    if (result.data === "all") {
      // Remove status param for 'all' to keep URL clean
      nextParams.delete("status");
    } else {
      nextParams.set("status", result.data);
    }

    // Reset pagination when filter changes
    nextParams.set("page", "1");
    setSearchParams(nextParams);
  };

  return (
    <div
      role="group"
      aria-label="Filter todos by status"
      className="inline-flex w-fit flex-wrap
               items-center gap-1 rounded-xl
               bg-slate-100 p-1"
    >
      {[
        { value: "all", label: "All Todos" },
        { value: "active", label: "Active" },
        { value: "completed", label: "Completed" },
      ].map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => handleStatusChange(value)}
          aria-pressed={currentStatus === value}
          className={`min-h-11 rounded-lg
                    border px-3 py-2
                    text-sm transition-colors
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-primary-700
                    ${
                      currentStatus === value
                        ? `border-primary-700 bg-white
                           font-semibold text-primary-700
                           shadow-sm`
                        : `border-transparent font-medium
                           text-slate-600 hover:bg-slate-200
                           hover:text-slate-900`
                    }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
