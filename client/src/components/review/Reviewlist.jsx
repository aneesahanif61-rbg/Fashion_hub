import toast from "react-hot-toast";
import { useUser } from "@clerk/react";
import useApi from "../../hooks/useApi";
import StarRating from "./StarRating";

const ReviewList = ({ reviews, onDeleted }) => {
  const { user } = useUser();
  const authApi = useApi();

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Delete your review?")) return;

    try {
      await authApi.delete(`/reviews/${reviewId}`);
      toast.success("Review deleted");
      onDeleted();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete review");
    }
  };

  if (reviews.length === 0) {
    return <p className="text-gray-500">No reviews yet. Be the first to review.</p>;
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review._id} className="rounded-lg bg-white p-4 shadow">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-gray-800">{review.userName}</p>
            <span className="text-xs text-gray-400">
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>

          <div className="mt-1">
            <StarRating value={review.rating} />
          </div>

          <p className="mt-2 text-sm text-gray-700">{review.comment}</p>

          {/* Delete button only on my own review */}
          {user?.id === review.user && (
            <button
              onClick={() => handleDelete(review._id)}
              className="mt-2 text-xs font-semibold text-red-600 hover:underline"
            >
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewList;