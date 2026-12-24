import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/react";
import useApi from "../hooks/useApi";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { isSignedIn } = useAuth();
  const authApi = useApi();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // The server sends the full products, so we keep them as they are
  const saveWishlist = (wishlist) => {
    setProducts(wishlist.products.filter(Boolean));
  };

  // Load the wishlist after login, empty it after logout
  useEffect(() => {
    if (!isSignedIn) {
      setProducts([]);
      return;
    }

    setLoading(true);
    authApi
      .get("/wishlist")
      .then((res) => saveWishlist(res.data.wishlist))
      .catch(() => toast.error("Could not load your wishlist"))
      .finally(() => setLoading(false));
  }, [isSignedIn, authApi]);

  const isWishlisted = (productId) => products.some((p) => p._id === productId);

  // One function for both add and remove
  const toggleWishlist = async (productId) => {
    if (!isSignedIn) {
      toast.error("Please sign in to use your wishlist");
      return;
    }

    try {
      const res = await authApi.post(`/wishlist/${productId}`);
      saveWishlist(res.data.wishlist);
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update wishlist");
    }
  };

  const value = {
    products,
    loading,
    wishlistCount: products.length,
    isWishlisted,
    toggleWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};

export const useWishlist = () => useContext(WishlistContext);