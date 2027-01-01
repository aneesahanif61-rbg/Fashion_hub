import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useApi from "../hooks/useApi";
import { useCart } from "../context/CartContext";
import Loader from "../components/common/Loader";
import { formatPrice, getFinalPrice } from "../utils/formatPrice";

const provinces = [
  "Sindh",
  "Punjab",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Islamabad",
  "Gilgit-Baltistan",
  "Azad Kashmir",
];

const Checkout = () => {
  const navigate = useNavigate();
  const authApi = useApi();
  const { items, loading, itemsPrice, shippingPrice, totalPrice, refreshCart } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    province: "Sindh",
    postalCode: "",
  });
  const [errors, setErrors] = useState({});
  const [placing, setPlacing] = useState(false);

  // Fill name, phone and address from the saved profile (if any)
  useEffect(() => {
    authApi
      .get("/users/me")
      .then((res) => {
        const u = res.data.user;
        setForm((prev) => ({
          ...prev,
          fullName: prev.fullName || u.name || "",
          phone: prev.phone || u.phone || "",
          address: prev.address || u.address || "",
        }));
      })
      .catch(() => {}); // the form still works without it
  }, [authApi]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Check the form before sending it
  const validate = () => {
    const newErrors = {};
    const phone = form.phone.replace(/[\s-]/g, "");

    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/^03\d{9}$/.test(phone)) newErrors.phone = "Enter a mobile number like 03001234567";
    if (form.address.trim().length < 10) newErrors.address = "Please enter your complete address";
    if (!form.city.trim()) newErrors.city = "City is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setPlacing(true);
    try {
      const res = await authApi.post("/orders", {
        shippingAddress: { ...form, phone: form.phone.replace(/[\s-]/g, "") },
        paymentMethod: "COD",
      });

      toast.success("Order placed successfully");
      navigate(`/order-success/${res.data.order._id}`, { replace: true });
      refreshCart(); // the server emptied the cart, so load it again
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not place the order");
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <Loader />;

  if (items.length === 0) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold text-primary">Your cart is empty</h1>
        <Link
          to="/products"
          className="mt-6 inline-block rounded bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  const inputStyle = (name) =>
    `w-full rounded border px-3 py-2 text-sm ${
      errors[name] ? "border-red-500" : "border-gray-300"
    }`;

  const ErrorText = ({ name }) =>
    errors[name] ? <p className="mt-1 text-xs text-red-600">{errors[name]}</p> : null;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-primary">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-3">
        {/* Left: address and payment */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-lg bg-white p-5 shadow">
            <h2 className="mb-4 font-bold text-primary">Shipping Address</h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Full name"
                  className={inputStyle("fullName")}
                />
                <ErrorText name="fullName" />
              </div>

              <div>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Mobile (03001234567)"
                  className={inputStyle("phone")}
                />
                <ErrorText name="phone" />
              </div>

              <div className="md:col-span-2">
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House no, street, area"
                  rows="2"
                  className={inputStyle("address")}
                />
                <ErrorText name="address" />
              </div>

              <div>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="City"
                  className={inputStyle("city")}
                />
                <ErrorText name="city" />
              </div>

              <select
                name="province"
                value={form.province}
                onChange={handleChange}
                className={inputStyle("province")}
              >
                {provinces.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>

              <input
                name="postalCode"
                value={form.postalCode}
                onChange={handleChange}
                placeholder="Postal code (optional)"
                className={inputStyle("postalCode")}
              />
            </div>
          </section>

          <section className="rounded-lg bg-white p-5 shadow">
            <h2 className="mb-4 font-bold text-primary">Payment Method</h2>

            <label className="flex items-center gap-3 rounded border border-primary p-3">
              <input type="radio" checked readOnly />
              <div>
                <p className="font-semibold">Cash on Delivery</p>
                <p className="text-xs text-gray-500">Pay in cash when your order arrives.</p>
              </div>
            </label>

            <label className="mt-3 flex items-center gap-3 rounded border border-gray-200 p-3 opacity-50">
              <input type="radio" disabled />
              <div>
                <p className="font-semibold">Easypaisa</p>
                <p className="text-xs text-gray-500">Coming soon.</p>
              </div>
            </label>
          </section>
        </div>

        {/* Right: order summary */}
        <aside className="h-fit rounded-lg bg-white p-5 shadow">
          <h2 className="font-bold text-primary">Order Summary</h2>

          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item._id} className="flex gap-3 text-sm">
                <img
                  src={item.product.images?.[0]?.url}
                  alt={item.product.name}
                  className="h-16 w-12 rounded object-cover"
                />
                <div className="flex-1">
                  <p className="line-clamp-1 font-semibold">{item.product.name}</p>
                  <p className="text-xs text-gray-500">
                    {item.size && `Size ${item.size}`}
                    {item.size && item.color && " · "}
                    {item.color}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.quantity} x {formatPrice(getFinalPrice(item.product))}
                  </p>
                </div>
                <p className="font-semibold">
                  {formatPrice(getFinalPrice(item.product) * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t pt-4 text-sm">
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

          <button
            type="submit"
            disabled={placing}
            className="mt-5 w-full rounded bg-primary py-3 font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
          >
            {placing ? "Placing order..." : "Place Order"}
          </button>
        </aside>
      </form>
    </div>
  );
};

export default Checkout;