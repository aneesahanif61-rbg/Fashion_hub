import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/react";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import Loader from "../components/common/Loader";
import StarRating from "../components/review/StarRating";
import ReviewList from "../components/review/ReviewList";
import ReviewForm from "../components/review/ReviewForm";
import { formatPrice } from "../utils/formatPrice";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  const loadProduct = useCallback(async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data.product);
    } catch (error) {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const loadReviews = useCallback(async () => {
    try {
      const res = await api.get(`/reviews/product/${id}`);
      setReviews(res.data.reviews);
    } catch (error) {
      toast.error("Could not load reviews");
    }
  }, [id]);

  // Load everything when the page opens (or the product id changes)
  useEffect(() => {
    setLoading(true);
    setActiveImage(0);
    setSize("");
    setColor("");
    setQuantity(1);
    loadProduct();
    loadReviews();
  }, [loadProduct, loadReviews]);

  // After a review is added or deleted, refresh both (rating changes too)
  const refreshReviews = () => {
    loadReviews();
    loadProduct();
  };

    const handleAddToCart = async () => {
    if (!isSignedIn) {
      toast.error("Please sign in to add items to your cart");
      return navigate("/sign-in");
    }
    if (product.sizes.length > 0 && !size) return toast.error("Please select a size");
    if (product.colors.length > 0 && !color) return toast.error("Please select a color");

    await addToCart({ productId: product._id, size, color, quantity });
  };

  if (loading) return <Loader />;

  if (!product) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-primary">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-gold underline">
          Back to products
        </Link>
      </div>
    );
  }

  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const finalPrice = hasDiscount ? product.discountPrice : product.price;
  const outOfStock = product.stock === 0;

  const optionStyle = (selected) =>
    `rounded border px-3 py-1 text-sm ${
      selected ? "border-primary bg-primary text-white" : "border-gray-300 hover:border-primary"
    }`;

  return (
    <div className="space-y-12">
      <div className="grid gap-8 md:grid-cols-2">
        {/* Left: images */}
        <div>
          <div className="aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
            <img
              src={product.images[activeImage]?.url}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-3 flex gap-2">
            {product.images.map((image, index) => (
              <img
                key={image.public_id}
                src={image.url}
                alt=""
                onClick={() => setActiveImage(index)}
                className={`h-20 w-16 cursor-pointer rounded object-cover border-2 ${
                  index === activeImage ? "border-primary" : "border-transparent"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: details */}
        <div>
          <p className="text-sm text-gray-500">
            <Link to="/products" className="hover:underline">Products</Link>
            {" / "}
            {product.category?.name}
          </p>

          <h1 className="mt-1 text-3xl font-bold text-primary">{product.name}</h1>

          <div className="mt-2 flex items-center gap-2">
            <StarRating value={product.ratings} />
            <span className="text-sm text-gray-600">
              {product.ratings} ({product.numReviews} reviews)
            </span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">{formatPrice(finalPrice)}</span>
            {hasDiscount && (
              <span className="text-lg text-gray-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <p className="mt-4 text-gray-700">{product.description}</p>

          {/* Quick facts */}
          <ul className="mt-4 space-y-1 text-sm text-gray-600">
            <li><span className="font-semibold">For:</span> {product.gender}</li>
            {product.fabric && <li><span className="font-semibold">Fabric:</span> {product.fabric}</li>}
            {product.embroidery && (
              <li><span className="font-semibold">Embroidery:</span> {product.embroidery}</li>
            )}
            <li>
              <span className="font-semibold">Availability:</span>{" "}
              {outOfStock ? (
                <span className="text-red-600">Out of stock</span>
              ) : (
                <span className="text-green-700">In stock ({product.stock} left)</span>
              )}
            </li>
          </ul>

          {/* Sizes */}
          {product.sizes.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 font-semibold">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)} className={optionStyle(size === s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {product.colors.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 font-semibold">Color</p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button key={c} onClick={() => setColor(c)} className={optionStyle(color === c)}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-5 flex items-center gap-3">
            <p className="font-semibold">Quantity</p>
            <div className="flex items-center rounded border border-gray-300">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1"
              >
                -
              </button>
              <span className="px-4">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-3 py-1"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="mt-6 w-full rounded bg-primary py-3 font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {outOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>

      {/* Reviews */}
      <section>
        <h2 className="mb-4 text-2xl font-bold text-primary">Customer Reviews</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <ReviewList reviews={reviews} onDeleted={refreshReviews} />
          <ReviewForm productId={id} onAdded={refreshReviews} />
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;