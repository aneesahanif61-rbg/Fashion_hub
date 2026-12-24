import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useWishlist } from "../../context/WishlistContext";

const WishlistButton = ({ productId, className = "" }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const active = isWishlisted(productId);

  const handleClick = (e) => {
    // The card is a link, so stop the click from opening the product page
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
  };

  return (
    <button
      onClick={handleClick}
      title={active ? "Remove from wishlist" : "Add to wishlist"}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow hover:scale-110 ${className}`}
    >
      {active ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-600" />}
    </button>
  );
};

export default WishlistButton;