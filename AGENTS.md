# AGENTS.md — frontend-noxus (Vue 3 + Quasar SPA)

SPA for **Noxus**, a management system for animal shelters / NGOs. It consumes
the Laravel API in the separate `backend-noxus` repository, which also holds
the project docs (`backend-noxus/docs/`).

## How to work on a task

1. Check `git status` first, so you don't mix your changes with existing ones.
2. Read the frontend slice pattern (below) and copy an existing page/service
   of a similar resource.
3. Build against the backend contract as it is (see *Backend integration*).
   If the screen needs a new or changed endpoint, the plan and contract must
   be approved by the user and implemented in `backend-noxus` **first**.
4. Make the smallest change that meets the requirement. Don't refactor
   unrelated code or introduce new patterns without a clear reason.
5. Validate as described in *Validation*.
6. Review the final diff for unintended changes, then report what you did,
   what you validated and any open limitations.

## Stack

Vue 3 · Quasar 2 (Vite) · Vue Router 4 · axios · ApexCharts · ESLint
(standard + `plugin:vue/vue3-essential`, **4-space indent**). Pinia is
installed but not used (see *State*).

## Commands

```bash
npm install
npm run dev     # http://localhost:8080 — needs the backend running on :8989
npm run lint    # must pass before you finish
npm run build   # must compile before you finish
```

In dev the API base URL is the relative `/api/`, proxied to Laravel (and
`/noxus-animals` to MinIO) by `devServer.proxy` in `quasar.config.js`. In
production builds `API_URL` supplies the absolute base URL.

## Architecture — the vertical slice

Every resource follows **Service → List page → Form page → route → menu**.
Read `backend-noxus/docs/patterns/frontend-vertical-slice.md` before adding
one, and copy an existing slice (e.g. `KennelsPage.vue` / `KennelsForm.vue` /
`kennelsService.js`).

| Layer | Location | Rule |
|-------|----------|------|
| Service | `src/services/<resource>Service.js` | Built on `useApi('<route>')` (`src/composables/UseApi.js`); one per API resource |
| List page | `src/pages/<Resource>Page.vue` | Table, filters, pagination |
| Form page | `src/pages/<Resource>Form.vue` | Create/edit; edit mode when the route has `:id` (`<route>-form/:id?`) |
| Dialogs / sections | `src/components/` | Extract when a page grows (e.g. `TransferStayDialog`, `AnimalHealthSection`) |
| Route | `src/router/routes.js` | `meta: { requiresAuth: true }` |
| Menu | **database** (backend seeder) | Never hardcode menu items in `MainLayout.vue` |
| Helpers | `src/utils/`, `src/composables/` | `notifications`, `dateHelper`, `currency`, `mask`, `usePermissions` |

## Components

- New components follow the dominant style: **`defineComponent` with a
  `setup()` function** that returns its bindings — not `<script setup>`.
  A few legacy files (`App.vue`, `LoginLayout.vue`, `Login.vue`,
  `EsqueciSenha.vue`, `ViewHeader.vue`) use the Options API or a plain export:
  keep their style when editing them, don't convert them.
- Prefer Quasar components over custom implementations.
- Pages orchestrate; API calls live in services, never in pages.
- Use `computed` for derived values instead of syncing duplicated refs; use
  `watch` only for real side effects (e.g. reload when a filter changes).
- Remove manually registered listeners/timers in `onBeforeUnmount`.

## State

- There are **no Pinia stores**. Shared session state (user, menus,
  permissions) lives in `src/services/authService.js` (reactive refs persisted
  in `localStorage`) and is read through `authService()` / `usePermissions()`.
- Keep page state local to the page. Don't create a Pinia store unless state
  is genuinely shared across unrelated pages and the user agrees.

## API calls and errors

- Use the `api` instance from `src/boot/axios.js` (through `useApi`). Don't
  create other axios instances.
- The interceptor already handles **403** globally (notifies and redirects
  home). Pages must not notify 403 again.
- Pages handle every other failure in `try/catch` with `notifyError` from
  `src/utils/notifications.js` — don't call Quasar `Notify` directly, and
  never swallow an error silently.
- Show feedback for loading and empty states (`:loading` on tables and
  buttons, a message when a list is empty).

## Forms

- Validation errors (422): follow the current pattern — one `notifyError` per
  entry of `error.response.data.errors`, with the backend's PT-BR message.
- Disable the submit button (`:loading`) while the request is in progress to
  prevent double submits.
- In edit mode, load the record and fill every field, including selects and
  nullable relations.
- Reuse `mask`, `dateHelper` and `currency` for inputs and display.
- Frontend validation is a convenience; the backend validates for real.

## Backend integration

- `backend-noxus` is the source of truth for the API. **Never invent** an
  endpoint path, request field, response shape or permission name.
- If `../backend-noxus` exists, check the route in `routes/api.php`, the
  FormRequest (fields/rules) and the Resource (response shape) before coding.
  If it isn't available, ask the user for the contract.
- If the contract is missing or insufficient, say what backend change is
  needed instead of working around it in the frontend.
- Form selects must call the backend's host-gated `*-options` routes (e.g.
  `GET /animals/form-options`), never the listed resource's own endpoint: a
  403 from a background fetch sends the user home.

## Validation

There is no automated test suite. Before saying a change is done:

1. `npm run lint` and `npm run build` pass.
2. Run the flow in the browser against the local API — for forms, both
   **create and edit**.
3. Check loading, empty, success and error states.
4. Check permission-based visibility (`usePermissions`) with a user that lacks
   the permission.
5. Check the browser console and failed network requests.

**Never claim a flow was validated if you didn't actually run it** — say what
was and wasn't tested.

## Other rules

- All user-facing text is **PT-BR**; code and identifiers in English.
- Show/hide actions with `usePermissions`; the backend still enforces them.
- Don't commit, push or open PRs unless the user asks.
