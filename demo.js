const products = [
  { id: 1, name: "Laptop", price: 50000, category: "Electronics", stock: 5 },
  { id: 2, name: "Phone", price: 20000, category: "Electronics", stock: 10 },
  { id: 3, name: "Tablet", price: 30000, category: "Electronics", stock: 0 },
  { id: 4, name: "Shirt", price: 1500, category: "Clothing", stock: 20 },
  { id: 5, name: "Shoes", price: 3000, category: "Clothing", stock: 15 }
];

const top_products = products.sort((a,b) => b.price - a.price);
const top2_products = top_products.slice(0,2);
console.log(top2_products);