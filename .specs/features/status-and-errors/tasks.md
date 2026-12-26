# Status e erros padronizados Tasks

**Approved**: 2026-12-26 - user: "criar o ERR-10 com esses textos, aprovo as fatias"
**Slice gate**: `npx vitest run --reporter=verbose`
**Run all**: `npx vitest run --reporter=verbose`
**Build**: `npm run lint; npm run build; npm test`

## Slices

- [x] **S1** Vitest e `notifyApiError`, usado na troca de status de Perfis, Usuários e Menus - FERR-01, FERR-02, FERR-03, FERR-04, FERR-05
  Where: `package.json` (devDependency `vitest`, script `test`), `vitest.config.js`, `src/utils/apiErrors.js`, `test/unit/apiErrors.test.js`, `src/pages/{Roles,Users,Menus}Page.vue` (`try/catch` dentro do `onOk`)
- [x] **S2** `isActive` nas 4 páginas, e Voluntários e Animais no helper - FSTS-01, FSTS-02
  Where: `src/constants/statusOptions.js`, `test/unit/statusOptions.test.js`, `src/pages/{Users,Menus,Roles,Volunteers,Animals}Page.vue`
- [ ] **S3** Formulário de voluntário com `1`/`2` - FSTS-03, FSTS-04
  Where: `src/constants/statusOptions.js` (`toStatusId`, `isActive`), `src/pages/VolunteersForm.vue`, `test/unit/statusOptions.test.js`
- [ ] **S4** 403, login e troca de senha no formato novo - FERR-06, FERR-07, FERR-08
  Where: `src/utils/apiErrors.js` (`forbiddenMessage`, `loginErrorMessage`), `src/boot/axios.js`, `src/pages/Login.vue`, `src/pages/MyAccount.vue`, `test/unit/apiErrors.test.js`

## Checks

**C1** - Perfis: inativar um perfil com usuários vinculados mostra "Não é possível inativar um perfil com usuários vinculados." e a lista não muda (FSTS-02)
Proof: browser, com o backend nxb-92 rodando

**C2** - Voluntários: inativar mostra "Inativo" na coluna e o botão passa a "Ativar"; salvar o formulário com o toggle desligado mantém "Inativo" (FSTS-01, FSTS-03)
Proof: browser, com o backend nxb-92 rodando

**C3** - Minha Conta: senha antiga errada mostra "Senha antiga incorreta!" (FERR-08)
Proof: browser, com o backend nxb-92 rodando

## Handoff

**Settled mid-build:** none
**Dispatched:** none
**Walked:** none
