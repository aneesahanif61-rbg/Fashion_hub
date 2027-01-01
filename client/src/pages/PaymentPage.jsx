import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import useApi from "../hooks/useApi";
import Loader from "../components/common/Loader";
import { formatPrice } from "../utils/formatPrice";

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const authApi = useApi();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSimulator, setShowSimulator] = useState(false);
  const [working, setWorking] = useState(false);
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    authApi
      .get(`/orders/${id}`)
      .then((res) => {
        const loaded = res.data.order;
        // Already paid: nothing to do here
        if (loaded.isPaid) navigate(`/order-success/${id}`, { replace: true });
        else setOrder(loaded);
      })
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id, authApi, navigate]);

  // Step 1: ask the server to start the payment
  const handlePay = async () => {
    setWorking(true);
    try {
      const res = await authApi.post(`/payments/easypaisa/${id}`);
      if (res.data.mode === "simulator") setShowSimulator(true);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not start the payment");
    } finally {
      setWorking(false);
    }
  };

  // Step 2 (test mode): the "Easypaisa" screen sends success or failure
  const finishPayment = async (success) => {
    if (success && !/^03\d{9}$/.test(mobile)) {
      return toast.error("Enter your Easypaisa mobile number like 03001234567");
    }

    setWorking(true);
    try {
      await authApi.post(`/payments/easypaisa/${id}/simulate`, { success });
      toast.success("Payment successful");
      navigate(`/order-success/${id}`, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Payment failed");
      setShowSimulator(false);
    } finally {
      setWorking(false);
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

  // Only a pending Easypaisa order can be paid
  if (order.paymentMethod !== "Easypaisa" || order.orderStatus !== "Pending") {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">This order cannot be paid online</h1>
        <Link to={`/orders/${id}`} className="mt-4 inline-block text-gold underline">
          View order
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="rounded-lg bg-white p-6 text-center shadow">
        <h1 className="text-2xl font-bold text-primary">Pay for your order</h1>
        <p className="mt-1 text-sm text-gray-500">
          Order #{order._id.slice(-8).toUpperCase()}
        </p>

        <p className="mt-6 text-sm text-gray-600">Amount to pay</p>
        <p className="text-4xl font-bold text-primary">{formatPrice(order.totalPrice)}</p>

        {!showSimulator ? (
          <>
            <button
              onClick={handlePay}
              disabled={working}
              className="mt-6 w-full rounded bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {working ? "Please wait..." : "Pay with Easypaisa"}
            </button>

            <Link
              to={`/orders/${id}`}
              className="mt-3 block text-sm text-gray-500 hover:underline"
            >
              Pay later (view order)
            </Link>
          </>
        ) : (
          // Test screen that behaves like the Easypaisa payment screen
          <div className="mt-6 rounded border-2 border-dashed border-green-600 p-4 text-left">
            <p className="rounded bg-yellow-100 p-2 text-center text-xs font-semibold text-yellow-800">
              TEST MODE: no real money is used
            </p>

            <label className="mt-4 block text-sm font-semibold">Easypaisa mobile number</label>
            <input
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="03001234567"
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm"
            />

            <button
              onClick={() => finishPayment(true)}
              disabled={working}
              className="mt-4 w-full rounded bg-green-600 py-2 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              Confirm Payment
            </button>
            <button
              onClick={() => finishPayment(false)}
              disabled={working}
              className="mt-2 w-full rounded border border-red-600 py-2 font-semibold text-red-600 hover:bg-red-600 hover:text-white disabled:opacity-50"
            >
              Simulate Failed Payment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;