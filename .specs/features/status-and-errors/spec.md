# Status e erros padronizados (nxf-70) Specification

**Approved**: 2026-12-26 - user: "aprovo os dois specs com esses textos"

## Problem Statement

As páginas de Usuários, Menus, Perfis e Voluntários decidem se um registro está ativo comparando o texto `status.name === 'Ativo'`. Em Usuários, Menus e Perfis, o `try/catch` fica fora do `onOk` do diálogo, então o erro do `changeStatus` nunca é pego e a mensagem de regra de negócio do backend ("Não é possível inativar um perfil com usuários vinculados.") nunca aparece. Cada página lê o erro de um jeito, e o backend `nxb-92` passa a responder num formato único.

## Goals

- [ ] Toda falha de troca de status mostra a mensagem do backend ao usuário.
- [ ] Ativo/inativo é decidido por `status.id` e pela constante `STATUS`, nunca pelo texto.
- [ ] Um helper único lê o formato de erro do `nxb-92` e as páginas desta feature o usam.

## Out of Scope

| Feature | Reason |
| --- | --- |
| Migrar os ~25 formulários que já leem `errors` para o helper | Q4: o 422 não muda de formato, eles continuam funcionando |
| Tratar 401 de sessão expirada (redirecionar ao login) | Não foi pedido; hoje não existe tratamento |
| Testes de componente Vue (montar páginas) | Q5: Vitest só para os helpers; telas por checagem no browser |

---

## Must never

| # | Must never | Criterion |
| --- | --- | --- |
| N1 | um erro do backend não chegar ao usuário (falha silenciosa) | FERR-02 |
| N2 | o 403 parar de redirecionar e de avisar | FERR-06 |
| N5 | a mudança de formato quebrar o login | FERR-07 |

N3 e N4 são do backend: `backend-noxus/.specs/features/status-and-errors/spec.md`.

## External behavior

None - o único serviço chamado é a API do próprio projeto, cujo contrato está em `backend-noxus/.specs/features/status-and-errors/spec.md` (STS-01..05, VOL-01..04, ERR-01..09).

## Assumptions & Open Questions

| Assumption / decision | Chosen default | Rationale | Confirmed? |
| --- | --- | --- | --- |
| Mensagem quando o erro não traz `message` nem `errors` | o texto que a página já usa hoje (ex.: `Erro ao alterar status do voluntário!`) | Mantém o que o usuário já vê nesses casos | y - Q4 delegated |

**Open questions:** none - all resolved or logged above.

## Answers

- Q4 até onde vai o frontend: "concordo com as outras recomendações" (recomendação: helper `notifyApiError`, corrigir o `try/catch` das páginas de status, comparar por `STATUS.ACTIVE`; os outros formulários ficam fora) - criteria FERR-01..FERR-05, FSTS-01, FSTS-02 / Out of Scope
- Q5 testes no frontend: "concordo com as outras recomendações" (recomendação: Vitest só para os helpers, telas por checagem no browser) - criteria FERR-01..FERR-07, FSTS-01, FSTS-03 / Out of Scope
- Q2 status do voluntário: "converter os dados" - criteria FSTS-03, FSTS-04
- Q7 o que nunca pode acontecer: "concordo com as outras recomendações" - criteria FERR-02, FERR-06, FERR-07
- Usar enum para comparação: "padronizar respostas changeStatus, (usar enum para comparacao)" - criteria FSTS-01

## User Stories

### P1: Erro de status sempre visível ⭐ MVP

**User Story**: Como administrador, quero ver por que a troca de status falhou, para saber o que fazer (por exemplo, desvincular os usuários de um perfil).

**Why P1**: Hoje a falha é silenciosa em 3 páginas.

**Acceptance Criteria**:

1. **FERR-01** WHEN `notifyApiError` recebe um erro 422 com `errors` THEN the system SHALL chamar `notifyError` uma vez para cada mensagem de cada campo, na ordem recebida
2. **FERR-02** WHEN `notifyApiError` recebe um erro com `message` e sem `errors` THEN the system SHALL chamar `notifyError` uma vez com essa `message`
3. **FERR-03** IF o erro não tem `response` (falha de rede) THEN `notifyApiError` SHALL chamar `notifyError` com `Erro de conexão com o servidor. Tente novamente mais tarde.`
4. **FERR-04** IF o erro tem status 403 THEN `notifyApiError` SHALL não chamar `notifyError`, porque o interceptor do axios já avisou
5. **FERR-05** IF o erro não tem `message` nem `errors` THEN `notifyApiError` SHALL chamar `notifyError` com o texto padrão que a página passou
6. **FSTS-02** WHEN o usuário confirma a troca de status em Usuários, Menus, Perfis, Voluntários ou Animais e o backend responde com erro THEN the system SHALL mostrar a mensagem do backend por `notifyApiError` e manter a lista como estava

**Independent Test**: em Perfis, inativar um perfil com usuários vinculados mostra "Não é possível inativar um perfil com usuários vinculados."

---

### P1: Ativo/inativo pelo id ⭐ MVP

**User Story**: Como desenvolvedor, quero decidir ativo/inativo por `status.id` e `STATUS`, para que mudar o texto do status não quebre a tela.

**Why P1**: É o "usar enum para comparação" do pedido.

**Acceptance Criteria**:

1. **FSTS-01** The system SHALL decidir o ícone, a cor e o rótulo (`Inativar`/`Ativar`) do botão de status em Usuários, Menus, Perfis e Voluntários por `isActive(status)`, que é verdadeiro só quando `status.id === STATUS.ACTIVE`
2. **FSTS-03** WHEN o formulário de voluntário salva THEN the system SHALL enviar `status: 1` com o toggle "Ativo" ligado e `status: 2` com ele desligado
3. **FSTS-04** WHEN o formulário de voluntário abre um voluntário existente THEN the system SHALL ligar o toggle "Ativo" só quando `status.id === STATUS.ACTIVE`

**Independent Test**: inativar um voluntário mostra "Inativo" na coluna Status e o botão passa a "Ativar".

---

### P1: Erros gerais no formato novo ⭐ MVP

**User Story**: Como usuário, quero continuar vendo os avisos de permissão, login e troca de senha depois da mudança do backend.

**Why P1**: O `nxb-92` troca `error` por `message`; sem isto, os avisos somem.

**Acceptance Criteria**:

1. **FERR-06** WHEN a API responde 403 THEN o interceptor do axios SHALL mostrar `data.message` (ou `Você não tem permissão para acessar este conteúdo.` quando não houver) e levar o usuário para `home`, se ele não estiver lá
2. **FERR-07** IF o login responde 401 THEN the system SHALL mostrar `Usuário inativo. Contate o administrador.` quando `code === 'inactive_user'`, e `Email ou senha incorretos.` nos outros casos
3. **FERR-08** IF a troca de senha em Minha Conta responde 422 THEN the system SHALL mostrar cada mensagem de `errors` por `notifyApiError`

**Independent Test**: login com um usuário inativo mostra "Usuário inativo. Contate o administrador."

---

## Sources

- Ticket nxf-70 (frontend) e nxb-92 (backend) - escopo da tarefa
- `backend-noxus/.specs/features/status-and-errors/spec.md` - o contrato que esta feature consome
- `src/pages/{Users,Menus,Roles,Volunteers,Animals}Page.vue`, `src/boot/axios.js`, `src/pages/Login.vue`, `src/pages/MyAccount.vue` - o comportamento atual
