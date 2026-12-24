import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { formatPrice } from "../../utils/formatPrice";
import WishlistButton from "./WishlistButton";

const ProductCard = ({ product }) => {
  const hasDiscount =
    product.discountPrice > 0 && product.discountPrice < product.price;
  const finalPrice = hasDiscount ? product.discountPrice : product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group block overflow-hidden rounded-lg bg-white shadow transition hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={product.images?.[0]?.url}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        {hasDiscount && (
          <span className="absolute left-2 top-2 rounded bg-primary px-2 py-1 text-xs font-bold text-white">
            -{discountPercent}%
          </span>
        )}

         <WishlistButton productId={product._id} className="absolute right-2 top-2" />

        {product.stock === 0 && (
          <span className="absolute bottom-2 left-2 rounded bg-gray-800 px-2 py-1 text-xs font-bold text-white">
            Out of stock
          </span>
        )}
      </div>

      {/* Details */}
      <div className="p-3">
        <p className="text-xs text-gray-500">
          {product.category?.name} · {product.gender}
        </p>
        <h3 className="mt-1 line-clamp-1 font-semibold text-gray-800">{product.name}</h3>

        <div className="mt-1 flex items-center gap-1 text-sm text-gold">
          <FaStar />
          <span className="text-gray-600">
            {product.ratings || 0} ({product.numReviews || 0})
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <span className="font-bold text-primary">{formatPrice(finalPrice)}</span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;