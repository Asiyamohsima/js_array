const products = [
  { id: 1, name: "Phone", price: 800 },
  { id: 2, name: "Mouse", price: 40 },
  { id: 3, name: "Laptop", price: 1200 }
];

const updatedProducts = products.map(product =>
  product.price > 500
    ? {
        ...product,
        discountedPrice: product.price * 0.8
      }
    : product
);

console.log(updatedProducts);