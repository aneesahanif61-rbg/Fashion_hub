import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import useApi from "../hooks/useApi";
import Loader from "../components/common/Loader";
import StatusBadge from "../components/common/StatusBadge";
import { formatPrice } from "../utils/formatPrice";

const MyOrders = () => {
  const authApi = useApi();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authApi
      .get("/orders/my")
      .then((res) => setOrders(res.data.orders))
      .catch(() => toast.error("Could not load your orders"))
      .finally(() => setLoading(false));
  }, [authApi]);

  if (loading) return <Loader />;

  if (orders.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">No orders yet</h1>
        <p className="mt-2 text-gray-500">When you place an order, it will show up here.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-primary">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="rounded-lg bg-white p-4 shadow">
            {/* Top row: order number, date, status */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold text-gray-800">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="text-xs text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <StatusBadge status={order.orderStatus} />
            </div>

            {/* Product pictures (first 4) */}
            <div className="mt-3 flex items-center gap-2">
              {order.items.slice(0, 4).map((item) => (
                <img
                  key={item._id}
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-12 rounded object-cover"
                />
              ))}
              {order.items.length > 4 && (
                <span className="text-sm text-gray-500">+{order.items.length - 4} more</span>
              )}
            </div>

            {/* Bottom row: total and button */}
            <div className="mt-3 flex items-center justify-between border-t pt-3">
              <p className="text-sm text-gray-600">
                {order.items.length} {order.items.length === 1 ? "item" : "items"} ·{" "}
                <span className="font-bold text-primary">{formatPrice(order.totalPrice)}</span>
              </p>
              <Link
                to={`/orders/${order._id}`}
                className="rounded border border-primary px-4 py-1 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;