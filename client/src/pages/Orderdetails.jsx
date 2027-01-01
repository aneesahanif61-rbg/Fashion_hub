import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import useApi from "../hooks/useApi";
import Loader from "../components/common/Loader";
import StatusBadge from "../components/common/StatusBadge";
import { formatPrice } from "../utils/formatPrice";

// The steps an order goes through
const steps = ["Pending", "Processing", "Shipped", "Delivered"];

const OrderDetails = () => {
  const { id } = useParams();
  const authApi = useApi();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    authApi
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id, authApi]);

  const handleCancel = async () => {
    if (!window.confirm("Do you want to cancel this order?")) return;

    setCancelling(true);
    try {
      const res = await authApi.put(`/orders/${id}/cancel`);
      setOrder(res.data.order);
      toast.success("Order cancelled");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not cancel the order");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <Loader />;

  if (!order) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">Order not found</h1>
        <Link to="/my-orders" className="mt-4 inline-block text-gold underline">
          Back to my orders
        </Link>
      </div>
    );
  }

  const address = order.shippingAddress;
  const currentStep = steps.indexOf(order.orderStatus); // -1 when cancelled

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/my-orders" className="text-sm text-gold hover:underline">
        &larr; Back to my orders
      </Link>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-primary">
            Order #{order._id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-gray-500">
            Placed on {new Date(order.createdAt).toLocaleDateString()}
          </p>
        </div>
        <StatusBadge status={order.orderStatus} />
      </div>

      {/* Status tracker */}
      <div className="mt-6 rounded-lg bg-white p-5 shadow">
        {order.orderStatus === "Cancelled" ? (
          <p className="text-center font-semibold text-red-600">This order was cancelled.</p>
        ) : (
          <div className="flex items-center">
            {steps.map((step, index) => (
              <div key={step} className="flex flex-1 flex-col items-center">
                <div className="flex w-full items-center">
                  {/* line before the circle */}
                  <div
                    className={`h-1 flex-1 ${
                      index === 0 ? "bg-transparent" : index <= currentStep ? "bg-primary" : "bg-gray-200"
                    }`}
                  ></div>

                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      index <= currentStep ? "bg-primary text-white" : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {index + 1}
                  </div>

                  {/* line after the circle */}
                  <div
                    className={`h-1 flex-1 ${
                      index === steps.length - 1
                        ? "bg-transparent"
                        : index < currentStep
                        ? "bg-primary"
                        : "bg-gray-200"
                    }`}
                  ></div>
                </div>
                <p className="mt-2 text-xs font-semibold text-gray-700">{step}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Items */}
      <div className="mt-6 space-y-3 rounded-lg bg-white p-5 shadow">
        <h2 className="font-bold text-primary">Items</h2>

        {order.items.map((item) => (
          <div key={item._id} className="flex gap-3 text-sm">
            <img src={item.image} alt={item.name} className="h-20 w-16 rounded object-cover" />
            <div className="flex-1">
              <Link to={`/products/${item.product}`} className="font-semibold hover:text-primary">
                {item.name}
              </Link>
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

      {/* Address, payment and totals */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg bg-white p-5 text-sm shadow">
          <h2 className="font-bold text-primary">Delivery Address</h2>
          <p className="mt-2">{address.fullName}</p>
          <p>{address.address}</p>
          <p>
            {address.city}, {address.province} {address.postalCode}
          </p>
          <p>{address.phone}</p>

          <h2 className="mt-4 font-bold text-primary">Payment</h2>
          <p className="mt-2">
            {order.paymentMethod === "COD" ? "Cash on Delivery" : order.paymentMethod}
          </p>
          <p className={order.isPaid ? "text-green-700" : "text-gray-500"}>
            {order.isPaid ? "Paid" : "Not paid yet"}
          </p>
        </div>

        <div className="h-fit rounded-lg bg-white p-5 text-sm shadow">
          <h2 className="font-bold text-primary">Order Summary</h2>
          <div className="mt-3 space-y-2">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{formatPrice(order.itemsPrice)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{order.shippingPrice === 0 ? "Free" : formatPrice(order.shippingPrice)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-base font-bold">
              <span>Total</span>
              <span className="text-primary">{formatPrice(order.totalPrice)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cancel button: only for Pending orders */}
      {order.orderStatus === "Pending" && (
        <button
          onClick={handleCancel}
          disabled={cancelling}
          className="mt-6 w-full rounded border border-red-600 py-3 font-semibold text-red-600 hover:bg-red-600 hover:text-white disabled:opacity-50"
        >
          {cancelling ? "Cancelling..." : "Cancel Order"}
        </button>
      )}
    </div>
  );
};

export default OrderDetails;