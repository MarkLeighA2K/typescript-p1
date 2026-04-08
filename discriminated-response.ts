// =============================================================
// Problem: Discriminated Response
// =============================================================
//
// Background:
// A discriminated union is a pattern where each member of a
// union type has a common "discriminant" property (e.g. `status`)
// with a unique literal value. TypeScript uses this property to
// narrow the type inside conditional branches.
//
// In this problem, `ApiResponse` is a union of `SuccessResponse`
// and `ErrorResponse`. Both share a `status` field but have
// different additional properties. The current implementation
// accesses `response.data` and `response.message` without
// narrowing first, causing TypeScript errors.
//
// -------------------------------------------------------------
// Your Task:
// Fix the `handleResponse` function so that it:
//   1. Checks the `status` discriminant to narrow the type.
//   2. Accesses `data` only when the response is a success.
//   3. Accesses `message` only when the response is an error.
//
// -------------------------------------------------------------
// Requirements:
//   - Print the number of items when status is "success".
//   - Print the error message when status is "error".
//
// -------------------------------------------------------------
// Constraints:
//   - Do NOT modify the `SuccessResponse` or `ErrorResponse` interfaces.
//   - Do NOT modify the `ApiResponse` type alias.
//   - The function must remain named `handleResponse`.
//   - Do NOT use type assertions (`as`) or `any`.
//
// -------------------------------------------------------------
// Expected Output:
//   handleResponse({ status: "success", data: ["Apples", "Bananas"] })
//   → "Items: 2"
//
//   handleResponse({ status: "error", message: "Not found" })
//   → "Error: Not found"
// =============================================================

interface SuccessResponse {
  status: "success";
  data: string[];
}

interface ErrorResponse {
  status: "error";
  message: string;
}

type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(response: ApiResponse) {
  // BUG: The compiler doesn't know if 'data' or 'message' exists yet.
  console.log(`Items: ${response.data.length}`);
  console.log(`Error: ${response.message}`);
}

handleResponse({ status: "success", data: ["Apples", "Bananas"] });
