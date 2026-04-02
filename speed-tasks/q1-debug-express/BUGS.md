# Bug Report — Express API

## Bug 1: Missing Body Parser Middleware
**Location**: Top-level app setup  
**Issue**: `express.json()` middleware was never registered, so `req.body` is always `undefined` for all POST/PUT requests.  
**Fix**: Added `app.use(express.json())` before route definitions.

## Bug 2: SQL Injection Vulnerability
**Location**: `GET /users` route  
**Issue**: User input (`req.query.name`) is directly concatenated into the SQL string using template literals. An attacker could inject malicious SQL like `' OR 1=1; DROP TABLE users; --`.  
**Fix**: Replaced string concatenation with a parameterized query using `$1` placeholder.

## Bug 3: Unhandled Async Error
**Location**: `GET /campaigns/:id` route  
**Issue**: The async handler throws an error (`throw new Error('Not found')`) without a try/catch block. In Express (without an async wrapper), this causes an unhandled promise rejection that crashes the server.  
**Fix**: Wrapped the handler in try/catch. Replaced the `throw` with `res.status(404).json(...)` for proper HTTP error response.

## Bug 4: Wrong HTTP Status Code
**Location**: `POST /campaigns` route  
**Issue**: Returns `200 OK` for a resource creation. The correct status for a newly created resource is `201 Created`.  
**Fix**: Changed `res.status(200)` to `res.status(201)`. Also added input validation and try/catch error handling.
