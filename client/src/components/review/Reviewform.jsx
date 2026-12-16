import { useState } from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/react";
import useApi from "../../hooks/useApi";

const ReviewForm = ({ productId, onAdded }) => {
  const { isSignedIn } = useAuth();
  const authApi = useApi();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  // Not signed in: ask to sign in
  if (!isSignedIn) {
    return (
      <p className="rounded bg-gold/20 p-4 text-sm">
        Please{" "}
        <Link to="/sign-in" className="font-semibold text-primary underline">
          sign in
        </Link>{" "}
        to write a review.
      </p>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating === 0) return toast.error("Please select a rating");
    if (!comment.trim()) return toast.error("Please write a comment");

    setSaving(true);
    try {
      await authApi.post(`/reviews/product/${productId}`, { rating, comment });
      toast.success("Thank you for your review");
      setRating(0);
      setComment("");
      onAdded();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add review");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-4 shadow">
      <h3 className="font-bold text-primary">Write a review</h3>

      {/* Clickable stars */}
      <div className="mt-2 flex gap-1 text-2xl">
        {[1, 2, 3, 4, 5].map((star) => (
          <button type="button" key={star} onClick={() => setRating(star)}>
            <FaStar className={star <= rating ? "text-gold" : "text-gray-300"} />
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this dress..."
        rows="3"
        className="mt-3 w-full rounded border border-gray-300 px-3 py-2 text-sm"
      />

      <button
        type="submit"
        disabled={saving}
        className="mt-3 rounded bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
      >
        {saving ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;