# AI Prompt Used to Scaffold CRUD Route

## Prompt Given to AI

```
Generate a complete Express.js CRUD route for a "clients" resource with the following requirements:

1. Use Express Router
2. Use PostgreSQL (pg library) with parameterized queries to prevent SQL injection
3. Use Zod for input validation with this schema:
   - name: required string, 1-255 chars
   - email: required valid email
   - industry: required string, 1-100 chars
   - contact_phone: optional string
   - website: optional valid URL
4. Implement all 5 CRUD operations:
   - POST /clients (create, return 201)
   - GET /clients (list all, sorted by created_at DESC)
   - GET /clients/:id (get one, 404 if not found)
   - PUT /clients/:id (partial update, 404 if not found)
   - DELETE /clients/:id (hard delete, 204 on success)
5. Every route must have try/catch error handling
6. Use TypeScript
7. Return proper HTTP status codes

Output just the code, no explanation needed.
```

## Why This Prompt Works

- **Specific tech stack**: Named the exact libraries (Express, pg, Zod) so the AI doesn't guess.
- **Schema defined upfront**: Gave exact field requirements to avoid generic placeholder code.
- **Explicit HTTP status codes**: Prevented the common AI mistake of returning 200 for everything.
- **Security requirement**: Mentioned "parameterized queries" explicitly to ensure safe SQL.
- **All 5 operations listed**: Ensured completeness rather than getting a partial CRUD.
- **Error handling requirement**: AI often skips try/catch unless explicitly asked.
