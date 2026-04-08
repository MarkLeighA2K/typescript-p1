// =============================================================
// Problem: Product Update
// =============================================================
//
// Background:
// The `updateProduct` function currently requires a full `Product`
// object as the second argument. This means you must provide ALL
// fields (id, name, price, stock) even when you only want to
// update one of them — which is inconvenient and error-prone.
//
// -------------------------------------------------------------
// Your Task:
// Fix the `updateProduct` function so that it:
//   1. Accepts a PARTIAL product object as the second argument.
//   2. Merges the updates into the current product correctly.
//   3. Always returns a complete, valid `Product` object.
//
// -------------------------------------------------------------
// Requirements:
//   - The return type must still be `Product`.
//   - The spread merge logic can remain the same.
//
// -------------------------------------------------------------
// Constraints:
//   - Do NOT modify the `Product` interface.
//   - Do NOT modify the `laptop` object or the `priceUpdate` object.
//   - The function must remain named `updateProduct`.
//   - The `updateProduct(laptop, priceUpdate)` call must compile without errors.
//
// -------------------------------------------------------------
// Expected Behavior:
//   updateProduct(laptop, { price: 1100 })
//   → { id: 101, name: "ProBook", price: 1100, stock: 5 }
// =============================================================

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const laptop: Product = { id: 101, name: "ProBook", price: 1200, stock: 5 };

// BUG: Currently, this requires a FULL product object to update just one field.
function updateProduct(currentProduct: Product, updates: Product): Product {
  return { ...currentProduct, ...updates };
}

const priceUpdate = { price: 1100 };
// This line should work, but currently causes a TS error because 'id', 'name', etc. are missing.
const updatedLaptop = updateProduct(laptop, priceUpdate);
