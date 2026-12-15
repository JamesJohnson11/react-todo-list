function SortBy({
  sortBy,
  sortDirection,
  onSortByChange,
  onSortDirectionChange,
}) {
  return (
    <div className="flex w-full flex-col gap-4 sm:flex-row">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="sortBy" className="form-label">
          Sort by
        </label>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="form-input cursor-pointer sm:w-40"
        >
          <option value="createdAt">Created At</option>
          <option value="title">Title</option>
        </select>
      </div>

      <div className="flex-1 sm:flex-none">
        <label htmlFor="order" className="form-label">
          Order
        </label>
        <select
          id="order"
          value={sortDirection}
          onChange={(e) => onSortDirectionChange(e.target.value)}
          className="form-input cursor-pointer sm:w-40"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>
    </div>
  );
}

export default SortBy;
