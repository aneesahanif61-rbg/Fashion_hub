import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowUpRight, Sparkles, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import api from "../services/api";
import Loader from "../components/common/Loader";
import ProductGrid from "../components/product/Productgrid";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load categories and featured products together
  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get("/categories"),
          api.get("/products?isFeatured=true&limit=8"),
        ]);
        setCategories(catRes.data.categories || []);
        setFeatured(prodRes.data.products || []);
      } catch (error) {
        toast.error("Could not load the home page data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-20 pb-12">
      {/* 1. Centered Clean Editorial Banner (No Side Box) */}
      <section className="relative overflow-hidden rounded-3xl border border-[#1E3A8A]/10 bg-[#FAF7F2] px-6 py-16 text-center shadow-sm sm:px-10 lg:py-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#1E3A8A]/5 blur-3xl" />

        <div className="relative mx-auto max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1E3A8A]/15 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1E3A8A] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>Balochi Heritage & Everyday Style</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Balochi Craft &{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] to-blue-700 bg-clip-text text-transparent">
              Casual Mix
            </span>{" "}
            Collection
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Handcrafted Balochi embroidered outfits, shawls, and everyday casual wear—curated for men and women with timeless style and daily comfort.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/products?gender=Women"
              className="group inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#1E3A8A]/20 transition-all hover:-translate-y-0.5 hover:bg-blue-950"
            >
              <span>Explore Women</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              to="/products?gender=Men"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
            >
              <span>Explore Men</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : (
        <>
          {/* 2. Curated Categories */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                  Collections
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Shop by Category
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E3A8A] hover:underline"
              >
                <span>All Categories</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {categories.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-[#FAF7F2] py-12 text-center text-sm text-slate-500">
                No categories available yet.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                {categories.map((category) => (
                  <Link
                    key={category._id}
                    to={`/products?category=${category._id}`}
                    className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {category.image?.url ? (
                      <img
                        src={category.image.url}
                        alt={category.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-slate-900 text-5xl font-bold text-white/90">
                        {category.name[0]}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                      <div>
                        <p className="text-[11px] uppercase tracking-widest text-amber-300/90">
                          Collection
                        </p>
                        <h3 className="text-base font-bold capitalize sm:text-lg">
                          {category.name}
                        </h3>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition group-hover:bg-white group-hover:text-[#1E3A8A]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* 3. Featured Products */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                  Handpicked For You
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Featured Products
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-800 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ProductGrid products={featured} />
          </section>

          {/* 4. Why Choose Us */}
          <section className="rounded-3xl border border-slate-200/80 bg-[#FAF7F2] p-6 sm:p-8">
            <div className="grid gap-6 md:grid-cols-3 md:divide-x md:divide-slate-200">
              {[
                {
                  icon: ShieldCheck,
                  title: "Balochi Craft & Casuals",
                  text: "Authentic embroidery & everyday wear for men and women.",
                },
                {
                  icon: RefreshCw,
                  title: "Cash on Delivery",
                  text: "Pay when your order arrives at your doorstep.",
                },
                {
                  icon: Truck,
                  title: "Free Shipping",
                  text: "On orders above Rs. 5,000 nationwide.",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`flex items-start gap-4 ${idx > 0 ? "md:pl-6" : ""}`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Home;