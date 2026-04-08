// =============================================================
// Problem: Ambiguous Calculator
// =============================================================
//
// Background:
// TypeScript's `+` operator behaves differently depending on
// the runtime types of its operands:
//   - number + number  → arithmetic addition
//   - string + string  → string concatenation
//   - number + string  → string concatenation (implicit coercion)
//
// The current implementation is ambiguous — TypeScript cannot
// resolve the overloaded behavior of `+` on `number | string`.
//
// -------------------------------------------------------------
// Your Task:
// Fix the `combine` function so that it:
//   1. Returns a NUMBER when BOTH inputs are numbers (addition).
//   2. Returns a STRING when EITHER/BOTH inputs are strings (concatenation).
//   3. Has correct TypeScript types — no `any`, no suppressed errors.
//
// -------------------------------------------------------------
// Requirements:
//   - Use function overloads to give callers accurate return types.
//   - Overload signatures must be precise for each input combination.
//   - The implementation signature may use `number | string` internally.
//   - All three console.log calls must produce the expected output.
//
// -------------------------------------------------------------
// Constraints:
//   - Do NOT use `any` or type assertions (`as`) to bypass the type system.
//   - Do NOT change the console.log call sites.
//   - The function must remain named `combine`.
//
// -------------------------------------------------------------
// Expected Output:
//   30
//   Hello World
//   10 items
// =============================================================

function combine(input1: number | string, input2: number | string) {
  // BUG: TypeScript complains because you can't + strings and numbers blindly.
  return input1 + input2;
}

console.log(combine(10, 20)); // Expected: 30
console.log(combine("Hello ", "World")); // Expected: "Hello World"
console.log(combine(10, " items")); // Expected: "10 items"
