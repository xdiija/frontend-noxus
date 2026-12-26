# status-and-errors proofs

**HEAD**: 8c70808
**Tree**: clean
**Shell**: /usr/bin/bash -o pipefail
**Result**: 18 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `walk - testado pelo usuário: "ok funciona" (agentes não testam no browser, AGENTS.md da raiz)` | pass (Walked) |
| C2 | `walk - testado pelo usuário: "ok funciona" (agentes não testam no browser, AGENTS.md da raiz)` | pass (Walked) |
| C3 | `walk - testado pelo usuário: "ok funciona" (agentes não testam no browser, AGENTS.md da raiz)` | pass (Walked) |
| FERR-01 | `run all` | pass |
| FERR-02 | `run all` | pass |
| FERR-03 | `run all` | pass |
| FERR-04 | `run all` | pass |
| FERR-05 | `run all` | pass |
| FSTS-02 | `check C1` | pass |
| FSTS-01 | `run all` | pass |
| FSTS-03 | `run all` | pass |
| FSTS-04 | `run all` | pass |
| FERR-06 | `run all` | pass |
| FERR-07 | `run all` | pass |
| FERR-08 | `check C3` | pass |
| Build | `npm run lint` | pass |
| Build | `npm run build` | pass |
| Build | `npm test` | pass |

## Output

`Run all` - exit 0

```
 ✓ test/unit/apiErrors.test.js > notifyApiError > FERR-02 mostra uma vez a message quando não há errors
 ✓ test/unit/apiErrors.test.js > notifyApiError > FERR-03 mostra o aviso de conexão quando o erro não tem response
 ✓ test/unit/apiErrors.test.js > notifyApiError > FERR-04 não mostra nada no 403, que o interceptor já avisou
 ✓ test/unit/apiErrors.test.js > notifyApiError > FERR-05 mostra o texto padrão da página quando não há message nem errors
 ✓ test/unit/apiErrors.test.js > handleForbidden > FERR-06 mostra a message do 403 e leva para a home
 ✓ test/unit/apiErrors.test.js > handleForbidden > FERR-06 usa o texto padrão quando o 403 vem sem message e não navega se já está na home
 ✓ test/unit/apiErrors.test.js > loginErrorMessage > FERR-07 avisa usuário inativo quando o 401 traz code inactive_user
 ✓ test/unit/apiErrors.test.js > loginErrorMessage > FERR-07 avisa email ou senha incorretos nos outros 401

 Test Files  2 passed (2)
      Tests  13 passed (13)
   Start at  10:12:21
   Duration  678ms (transform 123ms, setup 0ms, collect 134ms, tests 20ms, environment 1ms, prepare 282ms)

The CJS build of Vite's Node API is deprecated. See https://vite.dev/guide/troubleshooting.html#vite-cjs-node-api-deprecated for more details.
```
