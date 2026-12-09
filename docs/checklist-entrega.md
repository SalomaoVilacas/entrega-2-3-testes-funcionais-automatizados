# Checklist da Entrega Única (2+3)

Fonte principal: atividade-2.pdf, que substitui a divisão antiga das Entregas 2 e 3. O plano de ensino serve como contexto da disciplina. CT/EX e BUG-001 são rastreados a partir da Entrega 1. A solicitação detalhada também pede sete extras e evidências específicas para o pacote LaTeX.

Legenda: ✅ implementado e verificado; 🟡 implementado, com evidência ou ação de entrega pendente; ❌ ausente.

## Requisitos obrigatórios da atividade

| Estado | Pedido | Implementação e evidência |
|---|---|---|
| ✅ | Suíte de UI com pelo menos três fluxos críticos | 12 cenários Playwright em tests/ui/todo-flows.spec.ts, cobrindo CT-001, CT-003 e CT-005 a CT-015. JUnit atual: 12/12 aprovados, 0 falhas e 0 erros em reports/ui/junit.xml. HTML em reports/ui/html/ e capturas atuais em evidencias/ui/. |
| ✅ | API com pelo menos cinco operações, status, JSON e cenário de erro | 25/25 testes pytest/requests aprovados. GET, POST, PUT, DELETE e reordenação, com casos positivos, negativos e limites. Relatórios em reports/api/. |
| ✅ | Matriz de rastreabilidade teste → Entrega 1 → requisito | README.md, docs/rastreabilidade.md e apêndice LaTeX ligam testes UI, API e unidade a CT/EX ou indicam casos novos, associados a REQ-001 a REQ-010. |
| ✅ | README com pré-requisitos, instalação e comando para cada suíte | README.md contém Node, Python, preparação automática e comandos de unidade, cobertura, API, UI e mutação. |
| ✅ | Evidências reais das execuções | JUnit/HTML, relatórios de cobertura e mutação, logs e capturas atuais de UI estão no repositório. O print do workflow aprovado está em evidencias/ci-github-actions.png. |
| 🟡 | Repositório Git acessível ao professor | O remoto GitHub está configurado e o workflow passou. Falta confirmar que o professor tem acesso (repositório público ou convite) e enviar o link no Google Classroom. |

## Critérios de qualidade

| Estado | Critério | Resultado |
|---|---|---|
| ✅ | Testes independentes e banco limpo por caso | UI e API limpam bancos SQLite próprios antes de cada caso; não usam server/todos.db. |
| ✅ | Sem esperas fixas na UI | Playwright usa condições e asserções; não há waitForTimeout nos testes. |
| ✅ | Seletores resilientes e asserções explícitas | Papéis acessíveis, placeholders, texto e data-testid. |
| ✅ | Cenários negativos e limites | Títulos vazios/brancos, prioridade inválida, IDs inexistentes, payload inválido, limites de tamanho e filtros sem correspondência. |
| ✅ | Reprodutibilidade | npm run test:setup prepara Chromium e dependências Python; os scripts iniciam serviços e bancos isolados. |

## Sete extras solicitados

| Estado | Extra | Evidência |
|---|---|---|
| ✅ | Testes de unidade (+0,5) | 29 testes Vitest em quatro módulos; npm run test:unit. |
| ✅ | TDD (+0,5) | Dois ciclos Red → Green → Refactor em commits reais; evidências em evidencias/tdd/ e evidencias/tdd-git-log.txt. |
| ✅ | Cobertura (+0,5) | V8: 100% linhas, instruções e funções; 96,29% ramos. Relatórios em reports/coverage/. |
| ✅ | Mocks/stubs (+0,25) | tests/unit/todoService.test.js simula banco e verifica chamadas, respostas, transações e erros sem abrir SQLite. |
| ✅ | CI/CD e badge (+0,75) | Workflow aprovado em main no commit 16e2db5; print em evidencias/ci-github-actions.png. |
| ✅ | Mutation testing (+0,5) | 168/178 mutantes mortos; score 94,38%; relatórios HTML/JSON em reports/mutation/. |
| 🟡 | Relatório de qualidade e pacote Overleaf (+0,5) | Fontes e ZIP existem e refletem UI 12/12 e CI verde. As capturas das páginas de cobertura e mutação já estão em relatorio-latex/figuras/ e os fontes LaTeX as incluem. Reimporte o ZIP corrigido no Overleaf, compile e confira o PDF. |

## Defeitos e correções observadas

- BUG-001 (Entrega 1): prioridade urgent era aceita pela API. Corrigido com validação de domínio e verificado em testes de criação e edição, com TDD.
- BUG-002: checkbox de conclusão podia aparentar reverter enquanto aguardava a API. A atualização otimista foi implementada; CT-007 e CT-008 passaram na execução Playwright atual, junto com os outros dez cenários.
- Tentativa anterior de UI: Chromium não iniciou no ambiente local. O log está preservado em evidencias/execucao-ui-auditoria.log como histórico; a execução aprovada está nos relatórios atuais.

## Pendências para declarar a entrega concluída

1. Capturar as páginas HTML dos relatórios de cobertura e mutação, incluí-las em relatorio-latex/figuras/, atualizar o ZIP e gerar/conferir o PDF final no Overleaf. Instruções em docs/evidencias-relatorio.md.
2. Confirmar que o professor tem acesso ao GitHub (repositório público ou convite) e enviar o link no Google Classroom.

A atividade atualizada informa que não haverá apresentação oral.
