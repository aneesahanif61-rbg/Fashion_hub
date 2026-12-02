import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useApi from "../hooks/useApi";
import Loader from "../components/common/Loader";

const Profile = () => {
  const authApi = useApi();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [loading, setLoading] = useState(true);

  // Load profile from our own server
  useEffect(() => {
    authApi
      .get("/users/me")
      .then((res) => {
        const u = res.data.user;
        setUser(u);
        setForm({ name: u.name, phone: u.phone, address: u.address });
      })
      .catch(() => toast.error("Could not load profile"))
      .finally(() => setLoading(false));
  }, [authApi]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await authApi.put("/users/me", form);
      setUser(res.data.user);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <Loader />;

  const inputStyle = "w-full rounded border border-gray-300 px-3 py-2";

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-bold text-primary">My Profile</h1>
      <p className="mt-1 text-sm text-gray-500">
        {user?.email} ({user?.role})
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full name"
          className={inputStyle}
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone number"
          className={inputStyle}
        />
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
          rows="3"
          className={inputStyle}
        />
        <button
          type="submit"
          className="w-full rounded bg-primary py-2 font-semibold text-white hover:bg-primary-dark"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Profile;