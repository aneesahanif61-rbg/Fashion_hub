import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import { FREE_SHIPPING_ABOVE } from "../../utils/constants";

const CartSummary = ({ itemsPrice, shippingPrice, totalPrice }) => {
  const remaining = FREE_SHIPPING_ABOVE - itemsPrice;

  return (
    <div className="h-fit rounded-lg bg-white p-5 shadow">
      <h2 className="text-lg font-bold text-primary">Order Summary</h2>

      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Items</span>
          <span>{formatPrice(itemsPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shippingPrice === 0 ? "Free" : formatPrice(shippingPrice)}</span>
        </div>
        <div className="flex justify-between border-t pt-2 text-base font-bold">
          <span>Total</span>
          <span className="text-primary">{formatPrice(totalPrice)}</span>
        </div>
      </div>

      {remaining > 0 && (
        <p className="mt-3 rounded bg-gold/20 p-2 text-xs">
          Add {formatPrice(remaining)} more for free shipping.
        </p>
      )}

      <Link
        to="/checkout"
        className="mt-4 block rounded bg-primary py-3 text-center font-semibold text-white hover:bg-primary-dark"
      >
        Proceed to Checkout
      </Link>

      <Link to="/products" className="mt-3 block text-center text-sm text-gold hover:underline">
        Continue shopping
      </Link>
    </div>
  );
};

export default CartSummary;