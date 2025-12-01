const FilterBar = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  date,
  onDateChange,
  categories = [],
}) => (
  <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
    <label className="text-sm font-medium text-slate-600">
      Search
      <input
        type="text"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by title, speaker, or venue"
        className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </label>
    <label className="text-sm font-medium text-slate-600">
      Category
      <select
        value={category}
        onChange={(event) => onCategoryChange(event.target.value)}
        className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
      >
        <option value="">All categories</option>
        {categories.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
    <label className="text-sm font-medium text-slate-600">
      Earliest Date
      <input
        type="text"
        value={date}
        placeholder="YYYY-MM-DD or MM/DD/YYYY"
        onChange={(event) => onDateChange(event.target.value)}
        className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </label>
  </div>
);

export default FilterBar;


