# Intern TDD Exercise

A small TypeScript + Express project to practice Test-Driven Development. Your goal is to **make all tests pass** by implementing the missing behavior.

## Setup

```bash
npm install
```

## Run the tests

```bash
npm run intern:test
```

You should see failing tests at first. Implement the code described below until every test passes.

---

## What to implement

### 1. GET /api/ping (Express endpoint)

**File:** `src/routes/ping.ts`

Implement the `GET /api/ping` handler so that it:

- Responds with **HTTP status 200**
- Sends JSON with:
  - `ok: true`
  - `timestamp`: a valid **ISO 8601** date string (e.g. `new Date().toISOString()`)

The route is already mounted at `/api` in `src/app.ts`, so the full URL is `GET /api/ping`.

**CORS:** The app must allow all origins. Every response (including from this endpoint) must include the header `Access-Control-Allow-Origin: *`. Add the `cors` middleware in `src/app.ts` and configure it so that the response allows all origins (`*`).

---

### 2. formatGreeting (unit function)

**File:** `src/utils/formatGreeting.ts`

Implement `formatGreeting(name: string): string` so that:

- For a non-empty name (after trimming), return `"Hello, <name>!"`  
  Example: `formatGreeting("Alice")` → `"Hello, Alice!"`
- For an empty string or a string that is only whitespace, return `"Hello, World!"`  
  Examples: `formatGreeting("")` → `"Hello, World!"`, `formatGreeting("   ")` → `"Hello, World!"`
- The **name must be trimmed** before use: leading and trailing whitespace should not appear in the greeting.  
  Example: `formatGreeting("  Alice  ")` → `"Hello, Alice!"` (not `"Hello,   Alice  !"`).

---

## Tips

- Run `npm run intern:test` often to see which tests pass or fail.
- Read the test files in `src/__tests__/` for the exact expectations.
- You can run the server with `npm run build` then `npm start` to try the ping endpoint manually (e.g. `curl http://localhost:3000/api/ping`).

Good luck!
