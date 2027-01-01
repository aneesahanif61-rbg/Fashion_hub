import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import useApi from "../hooks/useApi";
import Loader from "../components/common/Loader";
import { formatPrice } from "../utils/formatPrice";

const OrderSuccess = () => {
  const { id } = useParams();
  const authApi = useApi();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id, authApi]);

  if (loading) return <Loader />;

  if (!order) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">Order not found</h1>
        <Link to="/products" className="mt-4 inline-block text-gold underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  const address = order.shippingAddress;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Thank you message */}
      <div className="text-center">
        <FaCheckCircle className="mx-auto text-6xl text-green-600" />
        <h1 className="mt-4 text-3xl font-bold text-primary">Thank you for your order</h1>
        <p className="mt-2 text-gray-600">
          Order <span className="font-bold">#{order._id.slice(-8).toUpperCase()}</span> has been
          placed. We will contact you on {address.phone} to confirm it.
        </p>
      </div>

      {/* Order details */}
      <div className="mt-8 space-y-6 rounded-lg bg-white p-5 shadow">
        <div className="grid gap-4 text-sm md:grid-cols-2">
          <div>
            <h2 className="font-bold text-primary">Delivery Address</h2>
            <p className="mt-1">{address.fullName}</p>
            <p>{address.address}</p>
            <p>
              {address.city}, {address.province} {address.postalCode}
            </p>
            <p>{address.phone}</p>
          </div>

          <div>
            <h2 className="font-bold text-primary">Order Info</h2>
            <p className="mt-1">Status: {order.orderStatus}</p>
            <p>Payment: {order.paymentMethod === "COD" ? "Cash on Delivery" : order.paymentMethod}</p>
            <p>Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="space-y-3 border-t pt-4">
          {order.items.map((item) => (
            <div key={item._id} className="flex gap-3 text-sm">
              <img src={item.image} alt={item.name} className="h-16 w-12 rounded object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-gray-500">
                  {item.size && `Size ${item.size}`}
                  {item.size && item.color && " · "}
                  {item.color}
                </p>
                <p className="text-xs text-gray-500">
                  {item.quantity} x {formatPrice(item.price)}
                </p>
              </div>
              <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="space-y-1 border-t pt-4 text-sm">
          <div className="flex justify-between">
            <span>Items</span>
            <span>{formatPrice(order.itemsPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{order.shippingPrice === 0 ? "Free" : formatPrice(order.shippingPrice)}</span>
          </div>
          <div className="flex justify-between text-base font-bold">
            <span>Total</span>
            <span className="text-primary">{formatPrice(order.totalPrice)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link
          to="/products"
          className="rounded bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
        >
          Continue Shopping
        </Link>
        <Link
          to="/my-orders"
          className="rounded border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-white"
        >
          My Orders
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;