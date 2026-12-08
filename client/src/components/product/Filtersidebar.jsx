import { useEffect, useState } from "react";

const genders = ["Men", "Women", "Unisex"];
const fabrics = ["Cotton", "Silk", "Ajrak", "Lawn", "Khaddar", "Velvet"];

// params = current URL filters, onChange({ key: value }) updates the URL
const FilterSidebar = ({ categories, params, onChange, onClear }) => {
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

  const titleStyle = "mb-2 font-bold text-primary";
  const inputStyle = "w-full rounded border border-gray-300 px-2 py-1 text-sm";

  return (
    <aside className="space-y-6 rounded-lg bg-white p-4 shadow">
      {/* Category */}
      <div>
        <h3 className={titleStyle}>Category</h3>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            name="category"
            checked={!params.category}
            onChange={() => onChange({ category: "" })}
          />
          All
        </label>
        {categories.map((category) => (
          <label key={category._id} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="category"
              checked={params.category === category._id}
              onChange={() => onChange({ category: category._id })}
            />
            {category.name}
          </label>
        ))}
      </div>

      {/* Gender */}
      <div>
        <h3 className={titleStyle}>Gender</h3>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="radio"
            name="gender"
            checked={!params.gender}
            onChange={() => onChange({ gender: "" })}
          />
          All
        </label>
        {genders.map((gender) => (
          <label key={gender} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="gender"
              checked={params.gender === gender}
              onChange={() => onChange({ gender })}
            />
            {gender}
          </label>
        ))}
      </div>

      {/* Fabric */}
      <div>
        <h3 className={titleStyle}>Fabric</h3>
        <select
          value={params.fabric || ""}
          onChange={(e) => onChange({ fabric: e.target.value })}
          className={inputStyle}
        >
          <option value="">All fabrics</option>
          {fabrics.map((fabric) => (
            <option key={fabric} value={fabric}>
              {fabric}
            </option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div>
        <h3 className={titleStyle}>Price (Rs.)</h3>
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className={inputStyle}
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className={inputStyle}
          />
        </div>
        <button
          onClick={applyPrice}
          className="mt-2 w-full rounded bg-gold py-1 text-sm font-semibold text-primary-dark"
        >
          Apply
        </button>
      </div>

      <button
        onClick={onClear}
        className="w-full rounded border border-primary py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
      >
        Clear all filters
      </button>
    </aside>
  );
};

export default FilterSidebar;