import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { Show, UserButton } from "@clerk/react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const links = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
];

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  return (
    <header className="bg-primary text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold">
          Sindhi <span className="text-gold">Dress Store</span>
        </Link>

        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "text-gold font-semibold" : "hover:text-gold"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-lg">
          <Link to="/wishlist" className="relative hover:text-gold">
          <FaHeart />
          {wishlistCount > 0 && (
          <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-primary-dark">
          {wishlistCount}
           </span>
         )}
          </Link>

          <Link to="/cart" className="relative hover:text-gold">
            <FaShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-primary-dark">
                {cartCount}
              </span>
            )}
          </Link>

                    <Show when="signed-in">
            <Link to="/my-orders" className="text-sm hover:text-gold">
              My Orders
            </Link>
            <UserButton />
          </Show>

          <Show when="signed-out">
            <Link
              to="/sign-in"
              className="rounded bg-gold px-4 py-1 text-sm font-semibold text-primary-dark"
            >
              Sign In
            </Link>
          </Show>
        </div>
      </div>
    </header>
  );
};

export default Navbar;