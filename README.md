# Test Instructions

**The test:** Get the application to run and fix the code so that all tests pass.

This assessment evaluates three areas: **data manipulation**, **endpoint implementation**, and **problem solving**. You will implement or fix code so that the automated tests pass; the test output indicates which areas are complete.

| Area | Focus |
|------|--------|
| **Data manipulation** | Working with strings, handling edge cases (empty input, whitespace), and producing the correct output shape. |
| **Endpoint usage** | Building a small HTTP API: status codes, JSON responses, and cross-origin behavior (CORS). |
| **Advanced problem solving** | Implementing an algorithm with clear constraints and efficient behavior (single-pass or equivalent). |

---

## Setup

```bash
npm install
```

## Run the test

```bash
npm run intern:test
```

The test is passing when every line in the output shows a green ✓ and the final line is **Passed**. Until then, fix the code and run `npm run intern:test` again.

---

## What to fix

### 1. Endpoint usage — GET /api/ping

**File:** `src/routes/ping.ts`

Implement the `GET /api/ping` handler so that it:

- Responds with **HTTP status 200**
- Sends JSON with:
  - `ok: true`
  - `timestamp`: a valid **ISO 8601** date string (e.g. `new Date().toISOString()`)

The route is already mounted at `/api` in `src/app.ts`, so the full URL is `GET /api/ping`.

**CORS:** The app must allow all origins. Every response (including from this endpoint) must include the header `Access-Control-Allow-Origin: *`. Add the `cors` middleware in `src/app.ts` and configure it so that the response allows all origins (`*`).

---

### 2. Data manipulation — formatGreeting

**File:** `src/utils/formatGreeting.ts`

Implement `formatGreeting(name: string): string` so that:

- For a non-empty name (after trimming), return `"Hello, <name>!"`  
  Example: `formatGreeting("Alice")` → `"Hello, Alice!"`
- For an empty string or a string that is only whitespace, return `"Hello, World!"`  
  Examples: `formatGreeting("")` → `"Hello, World!"`, `formatGreeting("   ")` → `"Hello, World!"`
- The **name must be trimmed** before use: leading and trailing whitespace should not appear in the greeting.  
  Example: `formatGreeting("  Alice  ")` → `"Hello, Alice!"` (not `"Hello,   Alice  !"`).

---

### 3. Advanced problem solving — lengthOfLongestSubstring

**File:** `src/utils/lengthOfLongestSubstring.ts`

Given a string `s`, return the **length** of the longest substring that does not contain any repeating character.

- Empty string `""` → `0`
- All characters unique (e.g. `"abc"`) → length of string (e.g. `3`)
- All same character (e.g. `"bbbbb"`) → `1`
- Examples: `"abcabcbb"` → `3` (substring `"abc"`); `"pwwkew"` → `3` (e.g. `"wke"` or `"kew"`).

You must compute the answer in one pass (or avoid nested loops over the whole string). The test includes cases that will fail on a naive “check every substring” approach.

---

## Tips

- Run `npm run intern:test` often to see which tests pass or fail.
- Read the test files in `src/__tests__/` for the exact expectations.
- You can run the server with `npm run build` then `npm start` to try the ping endpoint manually (e.g. `curl http://localhost:3000/api/ping`).
