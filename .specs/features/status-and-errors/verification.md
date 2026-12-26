# Status e erros padronizados verification

verified_sha: 8c708088e12bea83135c2bad2c2377974a8c8b55
**Verdict**: PASS
**Proofs**: `proofs.md` at 8c70808
**Verifier**: independent sub-agent (author != verifier)

## Findings

None - one throwaway Vitest probe (deleted) over the real `apiErrors.js`/`statusOptions.js` with backend-shaped payloads: 422 `errors` (array and bare string) shows each message, 422/409 `{message}` business rule shows "Não é possível inativar um perfil com usuários vinculados.", 403 in `notifyApiError` stays silent, 500 with empty body falls back to the page text, `handleForbidden` shows the backend `message` and pushes `home`, login 401 with `code: inactive_user` / without it gives the two spec texts, `isActive` ignores the name (`{id:2,name:'Ativo'}` -> false), `toStatusId` gives 1/2.

## Notes

- All 5 status pages (Users, Menus, Roles, Volunteers, Animals) now `await changeStatus` inside a `try` that lives inside `onOk`; `useApi.changeStatus` rethrows, so no path swallows the error (N1). `notifications()` uses the global `Notify`, so calling it from the async callback is safe.
- No `data.error` / `data?.error` read remains in `src/`; no `status.name === 'Ativo'` comparison remains. `status.name` is still used for display only (Status columns), which the spec allows.
- `AdoptionsPage.vue:135` still decides "active adoption" by `status?.name`; adoption statuses are a per-organization lookup, out of scope here.
- Login: an error with no `response` other than `ERR_NETWORK` (e.g. a timeout) now shows the connection message instead of "Erro ao efetuar login. Tente novamente."; harmless.
- Volunteers form sends `status: 1|2` via `toStatusId` and opens with `isActive(volunteer.status)`, matching VOL-03/VOL-04.
