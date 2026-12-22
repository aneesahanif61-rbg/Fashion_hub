import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/common/Loader";
import CartItem from "../components/cart/Cartitem";
import CartSummary from "../components/cart/Cartsummary";

const Cart = () => {
  const {
    items,
    loading,
    itemsPrice,
    shippingPrice,
    totalPrice,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (loading) return <Loader />;

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">Your cart is empty</h1>
        <p className="mt-2 text-gray-500">Add some beautiful Sindhi dresses to get started.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  const handleClear = () => {
    if (window.confirm("Remove all items from your cart?")) clearCart();
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary">Shopping Cart</h1>
        <button onClick={handleClear} className="text-sm text-red-600 hover:underline">
          Clear cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <CartItem
              key={item._id}
              item={item}
              onUpdate={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </div>

        <CartSummary
          itemsPrice={itemsPrice}
          shippingPrice={shippingPrice}
          totalPrice={totalPrice}
        />
      </div>
    </div>
  );
};

export default Cart;