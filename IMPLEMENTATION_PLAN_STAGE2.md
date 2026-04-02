# Stage 2 Implementation Plan — New Features

## Context
Extend the MADesigners ad agency platform (built in Stage 1) with 6 new features: authentication UI, CRUD modals, brief builder enhancements, settings page, additional themes, and OpenAI integration.

---

## Implementation Order

### Phase 1: Login Page + JWT Auth + Logout

**Create:**
- `frontend/src/context/AuthContext.tsx` — manages JWT token + user in localStorage, exposes `login()`, `logout()`, `isAuthenticated`, `user`, `token`
- `frontend/src/pages/LoginPage.tsx` — centered card with email/password form, calls `login()`, navigates to `/` on success
- `frontend/src/components/layout/ProfileDropdown.tsx` — dropdown from avatar click showing user name/email, "Settings" link, "Log Out" button

**Modify:**
- `frontend/src/App.tsx` — wrap in `AuthProvider`, add `/login` route outside Layout, add `ProtectedRoute` wrapper (redirects to `/login` if no token), restructure routes using `<Outlet>` pattern
- `frontend/src/components/layout/Header.tsx` — replace hardcoded "Jane Doe" with `useAuth().user`, make avatar clickable to toggle `ProfileDropdown`
- `frontend/src/components/layout/Layout.tsx` — adapt to work with Outlet-based routing

---

### Phase 2: Add Client / Add Campaign Modals

**Create:**
- `frontend/src/components/ui/Modal.tsx` — reusable modal (fixed overlay + centered card, close on backdrop/escape)
- `frontend/src/components/clients/AddClientModal.tsx` — form: Client Name, Industry, Contact Email, Website
- `frontend/src/components/campaigns/AddCampaignModal.tsx` — form: Campaign Name, Client (dropdown), Status, Budget, Start/End Date

**Modify:**
- `frontend/src/pages/ClientsPage.tsx` — add `useState` for local client list + modal state, add "Add Client" button (Plus icon, brand-600 style)
- `frontend/src/pages/CampaignsPage.tsx` — add `useState` for local campaign list + modal state, add "Add Campaign" button

---

### Phase 3: Brief Builder Enhancements

**Modify:**
- `frontend/src/components/brief-builder/Step1ClientDetails.tsx` — change Industry from text input to `<select>` dropdown (Beauty & Cosmetics, Technology, Food & Beverage, Fashion, Healthcare, Finance, Real Estate, Education, Automotive, Entertainment, Other)
- `frontend/src/components/brief-builder/AIOutput.tsx` — add "Add Campaign" button next to "Start Over", receives `onAddCampaign` callback prop
- `frontend/src/pages/BriefBuilderPage.tsx` — pass `onAddCampaign` handler to AIOutput (creates campaign from `brief.formData`, navigates to `/campaigns`)

---

### Phase 4: Settings Page + Change Password

**Create:**
- `frontend/src/pages/SettingsPage.tsx` — sectioned layout with "Security" section containing password change form (current password, new password, confirm). Calls `PUT /auth/password` with auth token.

**Modify:**
- `frontend/src/App.tsx` — add `/settings` route with `SettingsPage`
- `backend/src/routes/auth.ts` — add `PUT /password` endpoint (protected by `verifyAuth`): validate current password with bcrypt, hash new password, update DB
- `backend/src/middleware/validate.ts` — add `passwordChangeSchema` zod schema

---

### Phase 5: Two Additional Themes (Matrix + Pastel)

**Approach:** Keep Tailwind's `dark:` class system. Matrix uses `dark matrix` classes on `<html>`, Pastel uses `pastel` class. CSS custom properties override colors per theme.

**Theme definitions:**
- **Matrix**: green-on-black terminal style — `--theme-bg: #0a0a0a`, `--theme-text: #00ff41`, `--theme-brand: #00ff41`, green-tinted cards/borders
- **Pastel**: soft lavender-rose palette — `--theme-bg: #fef7ff`, `--theme-text: #4a4458`, `--theme-brand: #a78bfa`, pastel borders/accents

**Modify:**
- `frontend/src/index.css` — add CSS custom properties under `:root`, `.dark`, `.matrix`, `.pastel` selectors. Add override classes for theme-specific elements (sidebar, cards, inputs, buttons)
- `frontend/src/context/ThemeContext.tsx` — expand `Theme` type to `'light' | 'dark' | 'matrix' | 'pastel'`, add `setTheme(theme)` method, update class logic (remove all theme classes first, then apply correct ones)
- `frontend/src/pages/SettingsPage.tsx` — add "Appearance" section above Security with 4 theme preview cards in a 2x2 grid, active theme gets brand ring
- `frontend/src/components/layout/Header.tsx` — keep Sun/Moon as quick light/dark toggle (full selection in Settings)
- `frontend/tailwind.config.js` — optionally add CSS variable references to theme colors

---

### Phase 6: OpenAI Integration with User API Key

**Create:**
- `backend/src/db/migrations/001_user_settings.sql` — `user_settings` table (user_id UUID UNIQUE, openai_api_key_encrypted TEXT, timestamps)
- `backend/src/utils/encryption.ts` — AES-256-GCM encrypt/decrypt using Node `crypto` module, key from `ENCRYPTION_KEY` env var
- `backend/src/routes/settings.ts` — `GET /settings` (returns `{ hasApiKey }`), `PUT /settings/api-key` (encrypts + upserts), `DELETE /settings/api-key`
- `backend/src/routes/generate.ts` — `POST /generate/brief` (protected): fetches user's decrypted API key, calls OpenAI chat completions, streams response. Falls back to mock AI service if no key.

**Modify:**
- `backend/src/server.ts` — mount `/settings` and `/generate` routes
- `backend/src/middleware/validate.ts` — add `apiKeySchema` zod schema
- `ai-service/package.json` — add `openai` dependency
- `ai-service/src/routes/generate.ts` — accept optional `x-openai-key` header, use real OpenAI if present
- `frontend/src/pages/SettingsPage.tsx` — add "AI Integration" section: API key input (password field), save/remove buttons, connection status indicator
- `frontend/src/hooks/useBriefForm.ts` — replace hardcoded output with `POST /generate/brief` call using auth token. Handle streaming or JSON response.

---

## Files Summary

**New files (~12):**
- `frontend/src/context/AuthContext.tsx`
- `frontend/src/pages/LoginPage.tsx`
- `frontend/src/pages/SettingsPage.tsx`
- `frontend/src/components/layout/ProfileDropdown.tsx`
- `frontend/src/components/ui/Modal.tsx`
- `frontend/src/components/clients/AddClientModal.tsx`
- `frontend/src/components/campaigns/AddCampaignModal.tsx`
- `backend/src/db/migrations/001_user_settings.sql`
- `backend/src/utils/encryption.ts`
- `backend/src/routes/settings.ts`
- `backend/src/routes/generate.ts`

**Modified files (~15):**
- `frontend/src/App.tsx`
- `frontend/src/context/ThemeContext.tsx`
- `frontend/src/index.css`
- `frontend/src/components/layout/Header.tsx`
- `frontend/src/components/layout/Layout.tsx`
- `frontend/src/components/brief-builder/Step1ClientDetails.tsx`
- `frontend/src/components/brief-builder/AIOutput.tsx`
- `frontend/src/pages/BriefBuilderPage.tsx`
- `frontend/src/pages/ClientsPage.tsx`
- `frontend/src/pages/CampaignsPage.tsx`
- `frontend/src/hooks/useBriefForm.ts`
- `backend/src/routes/auth.ts`
- `backend/src/server.ts`
- `backend/src/middleware/validate.ts`
- `frontend/tailwind.config.js`
- `ai-service/src/routes/generate.ts`
- `ai-service/package.json`

---

## Verification Plan

1. **Auth**: Start app → redirects to /login. Login with jane@adagency.com / password123 → dashboard. Avatar shows "JD" / "Jane Doe". Click avatar → dropdown. Click "Log Out" → back to /login. Refresh while logged in → session persists.
2. **Add Client/Campaign**: /clients → click "Add Client" → fill form → new card appears. /campaigns → click "Add Campaign" → fill form → new row in table.
3. **Brief Builder**: /brief → Industry is a `<select>`. Complete all steps → AI output. Click "Add Campaign" on output page.
4. **Settings + Password**: /settings → page loads with sections. Change password (current: password123, new: newpass123). Logout, login with new password.
5. **Themes**: In Settings, switch between all 4 themes. Matrix = green text on black. Pastel = soft lavender. Light/dark still work.
6. **OpenAI**: In Settings, enter OpenAI API key → save. Brief Builder → submit → real AI response. Remove key → submit → fallback mock response.
