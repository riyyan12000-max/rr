// Turns 59.9 into "$59.90"
export function money(n) {
  return "$" + n.toFixed(2);
}

// Price after discount (the API gives price + discountPercentage)
export function finalPrice(product) {
  const discount = product.discountPercentage || 0;
  return Math.round(product.price * (1 - discount / 100) * 100) / 100;
}
