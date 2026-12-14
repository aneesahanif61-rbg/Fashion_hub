
import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError("");

        const [catRes, prodRes] = await Promise.all([
          axios.get("http://localhost:5000/api/categories"),
          axios.get("http://localhost:5000/api/products"),
        ]);

        const catList = Array.isArray(catRes.data)
          ? catRes.data
          : catRes.data.categories || [];

        const prodList = Array.isArray(prodRes.data)
          ? prodRes.data
          : prodRes.data.products || [];

        setCategories(catList);
        setProducts(prodList);

      } catch (err) {
        console.error("Home data error:", err);
        setError("Data load karne mein masla aaya.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <main className="min-h-screen bg-[#FCFAF6] text-[#382D25]">

      {/* CATEGORY SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">

        <div className="mb-10 text-center">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[4px] text-[#A67C52]">
            Discover Our Heritage
          </p>

          <h2 className="font-serif text-3xl font-medium tracking-wide text-[#49372B] md:text-4xl">
            Explore Our Collections
          </h2>

          <div className="mx-auto mt-4 h-[1px] w-16 bg-[#B99A75]" />

          <p className="mt-4 text-sm tracking-wide text-[#8B7969]">
            Beautiful traditions, timeless elegance.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="h-64 bg-[#EEE6DA]" />
                <div className="mt-4 h-4 w-2/3 bg-[#EEE6DA]" />
                <div className="mt-2 h-3 w-1/2 bg-[#EEE6DA]" />
              </div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="py-10 text-center text-[#8B7969]">
            No categories available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {categories.map((cat) => (
              <div
                key={cat._id || cat.id}
                className="group overflow-hidden border border-[#E9DFD2] bg-white transition-all duration-500 hover:-translate-y-1 hover:border-[#B99A75] hover:shadow-xl"
              >

                {/* FULL CATEGORY IMAGE */}
                {cat.image?.url && (
                  <div className="flex h-64 items-center justify-center overflow-hidden bg-[#F6F1E9] p-3">
                    <img
                      src={cat.image.url}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}

                {/* CATEGORY DETAILS */}
                <div className="px-5 py-5 text-center">

                  <h3 className="font-serif text-xl font-medium text-[#49372B] transition-colors duration-300 group-hover:text-[#A67C52]">
                    {cat.name}
                  </h3>

                  <p className="mt-2 text-xs leading-5 tracking-wide text-[#8B7969]">
                    {cat.description}
                  </p>

                  <div className="mx-auto mt-4 h-[1px] w-8 bg-[#B99A75] transition-all duration-300 group-hover:w-16" />

                </div>
              </div>
            ))}

          </div>
        )}
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="border-t border-[#E9DFD2] bg-[#F7F2EB]">

        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">

          <div className="mb-10 text-center">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[4px] text-[#A67C52]">
              Handpicked For You
            </p>

            <h2 className="font-serif text-3xl font-medium text-[#49372B] md:text-4xl">
              Featured Collection
            </h2>

            <div className="mx-auto mt-4 h-[1px] w-16 bg-[#B99A75]" />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="h-64 bg-[#E9DFD2]" />
                  <div className="mt-4 h-4 w-2/3 bg-[#E9DFD2]" />
                  <div className="mt-2 h-4 w-1/3 bg-[#E9DFD2]" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="border border-red-200 bg-red-50 p-5 text-center text-red-700">
              {error}
            </div>
          ) : featuredProducts.length === 0 ? (
            <p className="py-10 text-center text-[#8B7969]">
              No featured products available.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

              {featuredProducts.map((item) => (
                <div
                  key={item._id || item.id}
                  className="group overflow-hidden border border-[#E9DFD2] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className="flex h-64 items-center justify-center overflow-hidden bg-[#F6F1E9] p-3">
                    <img
                      src={
                        item.images?.[0]?.url ||
                        item.image ||
                        item.images?.[0]
                      }
                      alt={item.name || item.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 text-center">

                    <h3 className="truncate font-serif text-lg font-medium text-[#49372B]">
                      {item.name || item.title}
                    </h3>

                    <p className="mt-2 text-sm font-semibold tracking-wide text-[#A67C52]">
                      Rs. {item.price}
                    </p>

                  </div>
                </div>
              ))}

            </div>
          )}

        </div>
      </section>

    </main>
  );
}
