import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import Loader from "../components/common/Loader";
import Pagination from "../components/common/Pagination";
import ProductGrid from "../components/product/Productgrid";
import FilterSidebar from "../components/product/Filtersidebar";

// Products per page (use 6 while testing with few products)
const LIMIT = 9;

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");

  const page = Number(searchParams.get("page")) || 1;
  const sort = searchParams.get("sort") || "newest";

  // Categories for the sidebar (once)
  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data.categories))
      .catch(() => toast.error("Could not load categories"));
  }, []);

  // Load products every time the URL changes
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const params = Object.fromEntries(searchParams);
        const res = await api.get("/products", { params: { ...params, limit: LIMIT } });
        console.log("API URL:", api.defaults.baseURL);
        console.log("PRODUCTS RES:", res.data);
        setProducts(res.data.products || []);
        setTotal(res.data.total || 0);
        setPages(res.data.pages || 1);
      } catch (error) {
        console.error("LOAD ERROR:", error);
        toast.error("Could not load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [searchParams]);

  // Keep the search box in sync with the URL (for example after "Clear")
  useEffect(() => {
    setKeyword(searchParams.get("keyword") || "");
  }, [searchParams]);

  // Change one or more filters in the URL
  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });

    // A new filter always starts from page 1
    if (!("page" in changes)) next.delete("page");

    setSearchParams(next);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParams({ keyword: keyword.trim() });
  };

  const handlePageChange = (newPage) => {
    updateParams({ page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAll = () => {
    setSearchParams({});
  };

  return (
    <div>
      {/* Top bar: title, search, sort */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-primary">Our Products</h1>
          <p className="text-sm text-gray-500">{total} products found</p>
        </div>

        <form onSubmit={handleSearch} className="flex flex-1 gap-2 md:max-w-sm">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search dresses..."
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
          <button type="submit" className="rounded bg-primary px-4 text-sm font-semibold text-white">
            Search
          </button>
        </form>

        <select
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value })}
          className="rounded border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Filters button (phones only) */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="mb-4 w-full rounded border border-primary py-2 font-semibold text-primary lg:hidden"
      >
        {showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Sidebar: always visible on big screens */}
        <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <FilterSidebar
            categories={categories}
            params={Object.fromEntries(searchParams)}
            onChange={updateParams}
            onClear={clearAll}
          />
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          {loading ? (
            <Loader />
          ) : (
            <>
              <ProductGrid products={products} />
              <Pagination page={page} pages={pages} onPageChange={handlePageChange} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;