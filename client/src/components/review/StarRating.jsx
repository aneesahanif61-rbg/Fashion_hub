import { FaStar } from "react-icons/fa";

// value 4 -> 4 gold stars and 1 gray star
const StarRating = ({ value = 0 }) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={star <= Math.round(value) ? "text-gold" : "text-gray-300"}
        />
      ))}
    </div>
  );
};

export default StarRating;