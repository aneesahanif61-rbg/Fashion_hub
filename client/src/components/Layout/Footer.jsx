import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#FAF7F2] text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3">
          <Link
            to="/"
            className="inline-block text-xl font-bold tracking-tight text-[#1E3A8A] dark:text-blue-400"
          >
            Fashion Hub
          </Link>
          <p className="text-sm leading-relaxed opacity-80">
            Modern aur traditional collections, fabrics, aur everyday essentials
            aik jagah.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
            Shop
          </h3>
          <ul className="space-y-2 text-sm opacity-85">
            <li>
              <Link to="/products" className="hover:underline">
                All Products
              </Link>
            </li>
            <li>
              <Link to="/categories" className="hover:underline">
                Categories
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:underline">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:underline">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Account & Support */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
            Support
          </h3>
          <ul className="space-y-2 text-sm opacity-85">
            <li>
              <Link to="/orders" className="hover:underline">
                My Orders
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/shipping-policy" className="hover:underline">
                Shipping & Returns
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter / Note */}
        <div className="space-y-3">
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#1E3A8A] dark:text-blue-400">
            Updates
          </h3>
          <p className="text-sm opacity-80">
            New arrivals aur seasonal drops ki updates ke liye account se
            connected raho.
          </p>
          <Link
            to="/products"
            className="inline-block rounded bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-900"
          >
            Explore Collection
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs opacity-75 sm:flex-row">
          <p>© {year} Fashion Hub. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link to="/terms" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;