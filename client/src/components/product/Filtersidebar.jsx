import { useEffect, useState } from "react";

const genders = ["Men", "Women", "Unisex"];
const fabrics = ["Cotton", "Silk", "Ajrak", "Lawn", "Khaddar", "Velvet"];

// params = current URL filters, onChange({ key: value }) updates the URL
const FilterSidebar = ({ categories = [], params = {}, onChange, onClear }) => {
  const [minPrice, setMinPrice] = useState(params.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(params.maxPrice || "");

  // Keep the price boxes in sync when filters are cleared
  useEffect(() => {
    setMinPrice(params.minPrice || "");
    setMaxPrice(params.maxPrice || "");
  }, [params.minPrice, params.maxPrice]);

  const applyPrice = () => {
    onChange({ minPrice, maxPrice });
  };

  // Count how many filters are currently active
  const activeFilterCount = [
    params.category,
    params.gender,
    params.fabric,
    params.minPrice,
    params.maxPrice,
  ].filter(Boolean).length;

  return (
    <aside className="sticky top-24 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-6 shadow-sm transition-all">
      {/* Header with Active Count */}
      <div className="mb-6 flex items-center justify-between border-b border-stone-200 pb-4">
        <div className="flex items-center gap-2">
          <svg
            className="h-4 w-4 text-[#9A3412]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            Refine By
          </h2>
        </div>

        {activeFilterCount > 0 && (
          <span className="rounded-full bg-[#9A3412]/10 px-2.5 py-0.5 text-xs font-semibold text-[#9A3412]">
            {activeFilterCount} Active
          </span>
        )}
      </div>

      <div className="space-y-7">
        {/* Category List */}
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
            Category
          </h3>
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onChange({ category: "" })}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-all ${
                !params.category
                  ? "bg-stone-900 font-medium text-white shadow-sm"
                  : "text-stone-600 hover:bg-stone-200/60 hover:text-stone-900"
              }`}
            >
              <span>All Collections</span>
              {!params.category && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
              )}
            </button>

            {categories.map((category) => {
              const isSelected = params.category === category._id;
              return (
                <button
                  type="button"
                  key={category._id}
                  onClick={() => onChange({ category: category._id })}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm capitalize transition-all ${
                    isSelected
                      ? "bg-stone-900 font-medium text-white shadow-sm"
                      : "text-stone-600 hover:bg-stone-200/60 hover:text-stone-900"
                  }`}
                >
                  <span className="truncate">{category.name}</span>
                  {isSelected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gender Pills */}
        <div className="border-t border-stone-200/80 pt-6">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
            Gender
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onChange({ gender: "" })}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                !params.gender
                  ? "border-[#9A3412] bg-[#9A3412] text-white shadow-sm"
                  : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
              }`}
            >
              All
            </button>
            {genders.map((gender) => {
              const isSelected = params.gender === gender;
              return (
                <button
                  type="button"
                  key={gender}
                  onClick={() => onChange({ gender })}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? "border-[#9A3412] bg-[#9A3412] text-white shadow-sm"
                      : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                  }`}
                >
                  {gender}
                </button>
              );
            })}
          </div>
        </div>

        {/* Fabric Selection */}
        <div className="border-t border-stone-200/80 pt-6">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
            Fabric & Craft
          </h3>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onChange({ fabric: "" })}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                !params.fabric
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
              }`}
            >
              All
            </button>
            {fabrics.map((fabric) => {
              const isSelected = params.fabric === fabric;
              return (
                <button
                  type="button"
                  key={fabric}
                  onClick={() => onChange({ fabric })}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                    isSelected
                      ? "border-stone-900 bg-stone-900 text-white"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
                  }`}
                >
                  {fabric}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Range */}
        <div className="border-t border-stone-200/80 pt-6">
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">
            Price Range
          </h3>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-medium text-stone-400">
                Rs.
              </span>
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyPrice()}
                className="w-full rounded-xl border border-stone-300 bg-white py-2 pl-8 pr-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9A3412] focus:ring-1 focus:ring-[#9A3412]"
              />
            </div>

            <span className="text-stone-400">—</span>

            <div className="relative flex-1">
              <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-medium text-stone-400">
                Rs.
              </span>
              <input
                type="number"
                min="0"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyPrice()}
                className="w-full rounded-xl border border-stone-300 bg-white py-2 pl-8 pr-2 text-xs font-medium text-stone-800 outline-none transition focus:border-[#9A3412] focus:ring-1 focus:ring-[#9A3412]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={applyPrice}
            className="mt-3 w-full rounded-xl bg-[#9A3412] py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-[#7C2D12] active:scale-[0.99]"
          >
            Apply Price
          </button>
        </div>

        {/* Reset Button */}
        <div className="border-t border-stone-200/80 pt-5">
          <button
            type="button"
            onClick={onClear}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white py-2.5 text-xs font-semibold text-stone-700 transition hover:border-stone-900 hover:bg-stone-900 hover:text-white"
          >
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            Reset All Filters
          </button>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;