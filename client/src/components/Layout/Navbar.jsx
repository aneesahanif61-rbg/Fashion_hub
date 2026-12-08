import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useAuth, useClerk, UserButton } from '@clerk/react';

const Navbar = () => {
  const { isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/sign-in');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E7E0D5] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="/logo.png" 
            alt="Fashion Hub Logo" 
            className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-102"
            onError={(e) => {
              // Fallback agar image missing ho
              e.target.style.display = 'none';
            }}
          />
          {/* Fallback Text (visible only if logo fails to load or text backup is preferred) */}
          <span className="text-2xl font-extrabold tracking-tight text-[#0F172A] hidden sm:inline-block md:hidden lg:hidden">
            Fashion <span className="text-[#1E3A8A]">Hub</span>
          </span>
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <Link to="/" className="text-[#1E3A8A] transition-colors">
            Home
          </Link>
          <Link to="/products" className="text-[#475569] hover:text-[#1E3A8A] transition-colors">
            Products
          </Link>
        </nav>

        {/* Right Icons & Auth Controls */}
        <div className="flex items-center gap-4">
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="p-2 rounded-full text-[#475569] hover:text-[#1E3A8A] hover:bg-[#E2E8F0]/60 transition-colors"
          >
            <Heart className="w-5 h-5" />
          </Link>

          <Link
            to="/cart"
            aria-label="Cart"
            className="p-2 rounded-full text-[#475569] hover:text-[#1E3A8A] hover:bg-[#E2E8F0]/60 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
          </Link>

          {!isSignedIn ? (
            <Link
              to="/sign-in"
              className="px-4 py-1.5 rounded-md bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              Sign In
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              {UserButton && <UserButton />}
              <button
                onClick={handleSignOut}
                className="px-3.5 py-1.5 rounded-md border border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;