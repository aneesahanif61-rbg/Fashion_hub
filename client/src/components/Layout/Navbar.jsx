
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useAuth, useClerk, UserButton } from '@clerk/react';

const Navbar = () => {
  const { isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
    navigate('/sign-in');
  };

  const navClass = ({ isActive }) =>
    `relative py-2 text-[13px] uppercase tracking-[2px] transition-all duration-300
    after:absolute after:bottom-0 after:left-0 after:h-[1px]
    after:bg-[#A67C52] after:transition-all after:duration-300
    ${isActive
      ? 'font-semibold text-[#A67C52] after:w-full'
      : 'font-medium text-[#494039] after:w-0 hover:text-[#A67C52] hover:after:w-full'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#FCFAF6] text-[#332820]">

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#49372B] py-2 text-center">
        <p className="text-[9px] font-medium uppercase tracking-[3px] text-[#E9D8B9] sm:text-[10px]">
          Elegance in Every Thread — Discover Timeless Tradition
        </p>
      </div>

      {/* MAIN NAVBAR */}
      <div className="border-b border-[#E8DFD2]">
        <div className="mx-auto flex h-[82px] max-w-[1400px] items-center justify-between px-5 sm:px-10 lg:px-16">

          {/* BRAND LOGO */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3"
          >
            <img
              src="/logo.png"
              alt="Fashion Hub"
              className="h-11 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />

            <div className="flex flex-col">
              <span className="font-serif text-[25px] font-bold tracking-tight text-[#35271F]">
                Fashion
                <span className="text-[#A67C52]"> Hub</span>
              </span>

              <span className="mt-[-2px] text-[8px] uppercase tracking-[3px] text-[#A58B70]">
                Timeless Elegance
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-12 lg:flex">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>

            <NavLink to="/products" className={navClass}>
              Products
            </NavLink>
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* WISHLIST */}
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="group rounded-full p-2.5 transition-all duration-300 hover:bg-[#F1E9DE]"
            >
              <Heart
                size={20}
                strokeWidth={1.5}
                className="text-[#574638] transition-all duration-300 group-hover:scale-110 group-hover:text-[#A67C52]"
              />
            </Link>

            {/* CART */}
            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="group rounded-full p-2.5 transition-all duration-300 hover:bg-[#F1E9DE]"
            >
              <ShoppingBag
                size={20}
                strokeWidth={1.5}
                className="text-[#574638] transition-all duration-300 group-hover:scale-110 group-hover:text-[#A67C52]"
              />
            </Link>

            {/* AUTHENTICATION */}
            <div className="hidden items-center gap-4 sm:flex">

              {!isSignedIn ? (
                <Link
                  to="/sign-in"
                  className="border border-[#A67C52] bg-[#49372B] px-7 py-3 text-[11px] font-semibold uppercase tracking-[2px] text-white transition-all duration-300 hover:border-[#49372B] hover:bg-transparent hover:text-[#49372B]"
                >
                  Sign In
                </Link>
              ) : (
                <div className="flex items-center gap-3 border-l border-[#E5D9CA] pl-4">
                  {UserButton && <UserButton />}

                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="border border-[#D9C8B3] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#49372B] transition-all duration-300 hover:bg-[#49372B] hover:text-white"
                  >
                    Sign Out
                  </button>
                </div>
              )}

            </div>

            {/* MOBILE MENU */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="rounded-full p-2 text-[#49372B] transition-colors hover:bg-[#F1E9DE] lg:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="border-b border-[#E8DFD2] bg-[#FCFAF6] px-6 py-6 shadow-lg lg:hidden">

          <nav className="flex flex-col gap-3">

            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={navClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/products"
              onClick={() => setMobileMenuOpen(false)}
              className={navClass}
            >
              Products
            </NavLink>

          </nav>

          <div className="mt-5 border-t border-[#E8DFD2] pt-5">

            {!isSignedIn ? (
              <Link
                to="/sign-in"
                onClick={() => setMobileMenuOpen(false)}
                className="block bg-[#49372B] px-6 py-3 text-center text-xs font-semibold uppercase tracking-[2px] text-white"
              >
                Sign In
              </Link>
            ) : (
              <div className="flex items-center justify-between">
                {UserButton && <UserButton />}

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="border border-[#D9C8B3] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#49372B]"
                >
                  Sign Out
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </header>
  );
};

export default Navbar;
