// 4500 -> "Rs. 4,500"
export const formatPrice = (amount) => {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
};

// Price after discount
export const getFinalPrice = (product) =>
  product.discountPrice > 0 && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;