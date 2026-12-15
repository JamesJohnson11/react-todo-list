function SortBy({
  sortBy,
  sortDirection,
  onSortByChange,
  onSortDirectionChange,
}) {
  return (
    <div className="grid w-full grid-cols-1
                 gap-4 sm:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="sortBy" className="form-label">
          Sort by
        </label>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="form-input h-11 w-full cursor-pointer"
        >
          <option value="createdAt">Created At</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5">
        <label htmlFor="order" className="form-label">
          Order
        </label>
        <select
          id="order"
          value={sortDirection}
          onChange={(e) => onSortDirectionChange(e.target.value)}
          className="form-input h-11 w-full cursor-pointer"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
    </div>
  );
}

export default SortBy;
