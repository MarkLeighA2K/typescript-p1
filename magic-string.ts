// =============================================================
// Problem: Magic String
// =============================================================
//
// Background:
// Using `string` as a parameter type is too broad — it allows
// any string value, including typos and unhandled cases.
// TypeScript's union literal types let you restrict a parameter
// to a specific set of allowed string values, catching invalid
// inputs at compile time instead of silently failing at runtime.
//
// -------------------------------------------------------------
// Your Task:
// Fix the `processOrder` function so that it:
//   1. Only accepts valid order statuses as input.
//   2. Handles ALL valid statuses explicitly (no unhandled cases).
//   3. Rejects invalid or misspelled values at compile time.
//
// -------------------------------------------------------------
// Requirements:
//   - Add a handler for the "delivered" status.
//   - Use an exhaustiveness check (never type) in the else/default
//     branch to ensure all cases are always handled.
//
// -------------------------------------------------------------
// Constraints:
//   - Do NOT use `string` or `any` as the parameter type.
//   - The function must remain named `processOrder`.
//   - The two broken call sites at the bottom must now produce
//     TypeScript compile errors (do not delete them — let the
//     type system reject them).
//
// -------------------------------------------------------------
// Expected Behavior:
//   processOrder("pending")    → "Order is waiting..."
//   processOrder("shipped")    → "Order is on the way!"
//   processOrder("delivered")  → "Order has been delivered!"
//   processOrder("pendng")     → compile error (typo)
//   processOrder("cancelled")  → compile error (not a valid status)
// =============================================================

function processOrder(status: string) {
  if (status === "pending") {
    console.log("Order is waiting...");
  } else if (status === "shipped") {
    console.log("Order is on the way!");
  } else {
    console.log("Unknown status.");
  }
}

// BUG: These should not be allowed, but 'string' type allows them.
processOrder("pendng"); // Typo
processOrder("delivered"); // Valid logic, but not handled in the function
