// =============================================================
// Problem: Undefined User
// =============================================================
//
// Background:
// TypeScript allows marking interface properties as optional
// using `?`. However, accessing an optional property without
// checking if it exists first can cause runtime errors:
//   TypeError: Cannot read properties of undefined
//
// In this problem, `phoneNumber` is optional — not all users
// will have one. The current implementation blindly calls
// `.toUpperCase()` on it, which crashes when it is undefined.
//
// -------------------------------------------------------------
// Your Task:
// Fix the `printUserContact` function so that it:
//   1. Safely handles the case where `phoneNumber` is missing.
//   2. Prints the phone number in uppercase if it exists.
//   3. Prints a fallback message (e.g. "N/A") if it does not.
//
// -------------------------------------------------------------
// Requirements:
//   - No runtime errors for users without a phone number.
//   - Output must match the expected output below.
//
// -------------------------------------------------------------
// Constraints:
//   - Do NOT modify the `User` interface or the `users` array.
//   - Do NOT change the `users.forEach(printUserContact)` call.
//   - The function must remain named `printUserContact`.
//
// -------------------------------------------------------------
// Expected Output:
//   Contact: N/A
//   Contact: 09123456789
// =============================================================

interface User {
  id: number;
  username: string;
  email: string;
  phoneNumber?: string; // Optional
}

const users: User[] = [
  { id: 1, username: "dev_mark", email: "mark@example.com" },
  {
    id: 2,
    username: "intern_01",
    email: "intern@example.com",
    phoneNumber: "09123456789",
  },
];

function printUserContact(user: User) {
  // BUG: This will cause issues if phoneNumber is missing.
  console.log(`Contact: ${user.phoneNumber.toUpperCase()}`);
}

users.forEach(printUserContact);
