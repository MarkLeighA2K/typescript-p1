# TypeScript Practice Problems (Part 1)

A set of TypeScript exercises focused on common type system pitfalls and how to resolve them using proper TypeScript patterns. Each problem file contains a buggy or incomplete implementation with a detailed instruction set in the comments.

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- TypeScript installed globally:
  ```bash
  npm install -g typescript
  ```

---

## Project Structure

```
├── ambiguous-calculator.ts       # Problem: overloading + for number and string inputs
├── discriminated-response.ts     # Problem: narrowing union types via a discriminant field
├── magic-string.ts               # Problem: replacing loose string types with union literals
├── product-update.ts             # Problem: using Partial<T> for optional update payloads
├── undefined-user.ts             # Problem: safely accessing optional properties
├── solutions/
│   ├── ambiguous-calculator.solution.ts
│   ├── discriminated-response.solution.ts
│   ├── magic-string.solution.ts
│   ├── product-update.solution.ts
│   └── undefined-user.solution.ts
├── tsconfig.json
└── .gitignore
```

---

## How to Use

### Checking a problem file for type errors

```bash
npx tsc --noEmit <filename>.ts
```

Example:

```bash
npx tsc --noEmit ambiguous-calculator.ts
```

### Checking all files at once

```bash
npx tsc --noEmit
```

> The `tsconfig.json` is configured with `strict: true`, so all strict type checks are enabled.

---

## Problems

### 1. Ambiguous Calculator — `ambiguous-calculator.ts`

**Concept:** Function overloads

The `combine` function accepts `number | string` inputs but TypeScript cannot resolve
the correct return type. Fix it using function overload signatures so the return type
is precise based on the input combination.

---

### 2. Undefined User — `undefined-user.ts`

**Concept:** Optional chaining (`?.`) and nullish coalescing (`??`)

The `printUserContact` function crashes when a user has no `phoneNumber` because it
calls `.toUpperCase()` on a potentially `undefined` value. Fix it to handle the
missing field gracefully.

---

### 3. Magic String — `magic-string.ts`

**Concept:** Union literal types and exhaustiveness checking (`never`)

The `processOrder` function accepts any `string`, allowing typos and unhandled values
to pass through silently. Fix it by defining a strict `OrderStatus` union type and
adding an exhaustiveness check.

---

### 4. Product Update — `product-update.ts`

**Concept:** `Partial<T>` utility type

The `updateProduct` function requires a full `Product` object even when only one field
needs updating. Fix it using `Partial<T>` so callers can pass only the fields
they want to change.

---

### 5. Discriminated Response — `discriminated-response.ts`

**Concept:** Discriminated unions and type narrowing

The `handleResponse` function tries to access both `data` and `message` on a union
type without narrowing first. Fix it by using the `status` discriminant field to
narrow the type before accessing type-specific properties.

---

## Solutions

Each problem has a corresponding solution file in the `solutions/` folder.
Solution files contain renamed functions to avoid redeclaration conflicts when
TypeScript compiles the whole project together.

> `*.solution.ts` files are excluded from version control via `.gitignore`.
> Ask the problem author or your team lead for access if needed.

---

## Notes for Maintainers

- Do not modify the problem files' data (interfaces, arrays, call sites) — only the
  function implementations should be changed as part of the exercise.
- Each problem file's instruction set is written directly in the file as comments.
  Read the comments carefully before attempting a fix.
- If adding new problems, follow the same pattern:
  1. Create `<problem-name>.ts` with the buggy implementation and instructions as comments.
  2. Create `solutions/<problem-name>.solution.ts` with the fix and renamed functions.
