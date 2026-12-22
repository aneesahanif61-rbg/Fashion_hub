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
    <div className="space-y-12 pb-10">
      {/* 1. Full-Width Hero with Slightly Increased Height (No Images) */}
      <section className="w-full rounded-2xl border border-amber-500/20 bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#1E293B] px-6 py-11 text-center text-white shadow-sm sm:px-10 sm:py-14">
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Balochi Heritage & Everyday Style</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Balochi Craft &{" "}
            <span className="text-amber-300">Casual Mix</span> Collection
          </h1>

          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            Handcrafted Balochi embroidered outfits, shawls, and everyday casual wear curated for men and women with timeless style and daily comfort.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/products?gender=Women"
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-300 sm:text-sm"
            >
              <span>Explore Women</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              to="/products?gender=Men"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-xs font-semibold text-white transition hover:border-amber-300 hover:text-amber-300 sm:text-sm"
            >
              <span>Explore Men</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : (
        <>
          {/* 2. Curated Categories */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                  Collections
                </p>
                <h2 className="mt-0.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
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
              <div className="rounded-2xl border border-dashed border-slate-300 bg-[#FAF7F2] py-10 text-center text-sm text-slate-500">
                No categories available yet.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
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
                        <p className="text-[10px] uppercase tracking-widest text-amber-300/90">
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
          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                  Handpicked For You
                </p>
                <h2 className="mt-0.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                  Featured Products
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-800 transition hover:border-[#1E3A8A] hover:text-[#1E3A8A]"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ProductGrid products={featured} />
          </section>

          {/* 4. Why Choose Us */}
          <section className="rounded-2xl border border-slate-200/80 bg-[#FAF7F2] p-5 sm:p-6">
            <div className="grid gap-5 md:grid-cols-3 md:divide-x md:divide-slate-200">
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
                    className={`flex items-start gap-3.5 ${idx > 0 ? "md:pl-5" : ""}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A] text-white shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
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