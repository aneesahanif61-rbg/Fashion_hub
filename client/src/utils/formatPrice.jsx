// 4500 -> "Rs. 4,500"
export const formatPrice = (amount) => {
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
};