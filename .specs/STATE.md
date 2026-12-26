# STATE

## Decisions

### AD-001
- **Decision**: Uma feature que toca os dois repositórios tem um spec em cada um, com o mesmo nome de pasta; o do backend define o contrato da API e o do frontend o consome. `.specs/` é versionado nos dois.
- **Reason**: `check_proofs.py` roda no `HEAD` de um repositório só, e os PRs de cada repositório são integrados separadamente (backend primeiro).
- **Trade-off**: O contrato fica num repositório e o frontend aponta para ele, em vez de um spec único.
- **Scope**: todas as features de `backend-noxus` e `frontend-noxus`
- **Date**: 2026-12-26
- **Status**: active

## Testing

> From `frontend-noxus/AGENTS.md` (sem suíte automatizada até aqui) e a resposta Q5 de status-and-errors ("concordo com as outras recomendações": Vitest só para helpers, telas por checagem no browser).

| Code layer | Test type | Depth | Location | Command |
| --- | --- | --- | --- | --- |
| Helpers puros (`src/utils`, `src/constants`) | unit (Vitest) | todos os ramos; 1:1 com os critérios | `test/unit/<arquivo>.test.js` | `npx vitest run <file>` |
| Páginas e layouts Vue | checagem no browser | estados de sucesso, erro, vazio e carregando | `## Checks` do tasks.md | `npm run dev` + browser |
| Build | lint + build | - | - | `npm run lint; npm run build` |

- Teste com requisito: `it('<ID> ...')`, para o reporter `verbose` imprimir o ID.

## Handoff
