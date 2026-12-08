import { useEffect, useState } from "react";
import axios from "axios";

const CATEGORIES = [
  { id: "outerwear", name: "Outerwear", subtitle: "Structured coats & layers" },
  { id: "eastern", name: "Eastern Edit", subtitle: "Embroidered & festive wear" },
  { id: "essentials", name: "Daily Essentials", subtitle: "Soft basics & tees" },
  { id: "accessories", name: "Accessories", subtitle: "Bags, scarves & accents" },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError("");
        // Apne backend endpoint ke mutabiq URL adjust karein
        const res = await axios.get("http://localhost:5000/api/products");
        const list = Array.isArray(res.data) ? res.data : res.data.products || [];
        setProducts(list);
      } catch (err) {
        setError("Products load karne mein masla aaya.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      {/* Aapka existing Hero section yahan rahega */}

      {/* 1. CATEGORIES SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Browse By Department
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mt-1">Shop by Category</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 hover:border-slate-400 dark:hover:border-slate-600 transition"
            >
              <h3 className="font-semibold text-lg">{cat.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {cat.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FEATURED PRODUCTS + LOADING STATE */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Handpicked For You
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mt-1">Featured Collection</h2>
          </div>
        </div>

        {loading ? (
          /* Loading Skeleton */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 animate-pulse"
              >
                <div className="h-52 rounded-xl bg-slate-200 dark:bg-slate-800 mb-4" />
                <div className="h-4 w-2/3 rounded bg-slate-200 dark:bg-slate-800 mb-2" />
                <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-300 bg-red-50 dark:bg-red-950/40 p-4 text-red-700 dark:text-red-300">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((item) => (
              <div
                key={item._id || item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900 shadow-sm"
              >
                <img
                  src={item.image || item.images?.[0]}
                  alt={item.name || item.title}
                  className="h-56 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold truncate">
                    {item.name || item.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Rs. {item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
