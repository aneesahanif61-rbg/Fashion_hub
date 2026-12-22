import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/react";
import useApi from "../hooks/useApi";
import { getFinalPrice } from "../utils/formatPrice";
import { FREE_SHIPPING_ABOVE, SHIPPING_FEE } from "../utils/constants";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isSignedIn } = useAuth();
  const authApi = useApi();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Save the cart from the server (ignore items whose product was deleted)
  const saveCart = (cart) => {
    setItems(cart.items.filter((item) => item.product));
  };

  const loadCart = useCallback(async () => {
    try {
      const res = await authApi.get("/cart");
      saveCart(res.data.cart);
    } catch (error) {
      toast.error("Could not load your cart");
    }
  }, [authApi]);

  // Load the cart after login, empty it after logout
  useEffect(() => {
    if (!isSignedIn) {
      setItems([]);
      return;
    }

    setLoading(true);
    loadCart().finally(() => setLoading(false));
  }, [isSignedIn, loadCart]);

  // data = { productId, size, color, quantity }
  const addToCart = async (data) => {
    if (!isSignedIn) {
      toast.error("Please sign in to add items to your cart");
      return false;
    }

    try {
      const res = await authApi.post("/cart", data);
      saveCart(res.data.cart);
      toast.success("Added to cart");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add to cart");
      return false;
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      const res = await authApi.put(`/cart/${itemId}`, { quantity });
      saveCart(res.data.cart);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update quantity");
    }
  };

  const removeItem = async (itemId) => {
    try {
      const res = await authApi.delete(`/cart/${itemId}`);
      saveCart(res.data.cart);
      toast.success("Item removed");
    } catch (error) {
      toast.error("Could not remove item");
    }
  };

  const clearCart = async () => {
    try {
      await authApi.delete("/cart");
      setItems([]);
    } catch (error) {
      toast.error("Could not clear cart");
    }
  };

  // Totals are calculated from the items, not stored
  const totals = useMemo(() => {
    const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const itemsPrice = items.reduce(
      (sum, item) => sum + getFinalPrice(item.product) * item.quantity,
      0
    );
    const shippingPrice = items.length === 0 || itemsPrice >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;

    return { cartCount, itemsPrice, shippingPrice, totalPrice: itemsPrice + shippingPrice };
  }, [items]);

  const value = {
    items,
    loading,
    ...totals,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    refreshCart: loadCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// Short way to use the cart in any component: const { items } = useCart();
export const useCart = () => useContext(CartContext);