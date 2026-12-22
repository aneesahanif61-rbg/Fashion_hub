import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import { formatPrice, getFinalPrice } from "../../utils/formatPrice";

const CartItem = ({ item, onUpdate, onRemove }) => {
  const { product, quantity } = item;
  const unitPrice = getFinalPrice(product);

  return (
    <div className="flex gap-4 rounded-lg bg-white p-3 shadow">
      <Link to={`/products/${product._id}`}>
        <img
          src={product.images?.[0]?.url}
          alt={product.name}
          className="h-28 w-24 rounded object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link
            to={`/products/${product._id}`}
            className="font-semibold text-gray-800 hover:text-primary"
          >
            {product.name}
          </Link>
          <p className="text-sm text-gray-500">
            {item.size && `Size: ${item.size}`}
            {item.size && item.color && " · "}
            {item.color && `Color: ${item.color}`}
          </p>
          <p className="text-sm font-semibold text-primary">{formatPrice(unitPrice)}</p>
        </div>

        <div className="flex items-center justify-between">
          {/* Quantity */}
          <div className="flex items-center rounded border border-gray-300 text-sm">
            <button
              onClick={() => onUpdate(item._id, quantity - 1)}
              disabled={quantity <= 1}
              className="px-3 py-1 disabled:opacity-30"
            >
              -
            </button>
            <span className="px-3">{quantity}</span>
            <button
              onClick={() => onUpdate(item._id, quantity + 1)}
              disabled={quantity >= product.stock}
              className="px-3 py-1 disabled:opacity-30"
            >
              +
            </button>
          </div>

          <p className="font-bold text-gray-800">{formatPrice(unitPrice * quantity)}</p>

          <button
            onClick={() => onRemove(item._id)}
            className="text-red-600 hover:text-red-800"
            title="Remove"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;