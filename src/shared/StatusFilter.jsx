import { useSearchParams } from "react-router";

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentStatus = searchParams.get("status") || "all";

  const handleStatusChange = (status) => {
    const nextParams = new URLSearchParams(searchParams);

    if (status === "all") {
      // Remove status param for 'all' to keep URL clean
      nextParams.delete("status");
    } else {
      nextParams.set("status", status);
    }

    // Reset pagination when filter changes
    nextParams.set("page", "1");
    setSearchParams(nextParams);
  };

  return (
    <div
      role="group"
      aria-label="Filter tasks by status"
      className="inline-flex w-fit flex-wrap items-center
               gap-1 rounded-lg bg-slate-100 p-1"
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
          className={`rounded-md px-3 py-2 text-sm
                    font-medium transition-colors
                    ${
                      currentStatus === value
                        ? "bg-white text-slate-700 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;
