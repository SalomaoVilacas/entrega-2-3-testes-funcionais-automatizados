# Entrega Única (2+3) — Testes Funcionais Automatizados

![GitHub Actions](https://github.com/OWNER/REPOSITORY/actions/workflows/ci.yml/badge.svg?branch=main)

UEA — Escola Superior de Tecnologia · Engenharia de Computação · ESTCMP069  
Turma ECP08_T01-2026/02 · Prof. Jonathas Silva dos Santos  
Aluno: Salomão Augusto Vilaça Corrêa · 09/12/2026

> **Badge:** o repositório local ainda não tem um remoto GitHub. Ao publicar, substitua `OWNER/REPOSITORY` pelo endereço do remoto para ativar o badge da pipeline.

## Objetivo e escopo

Esta entrega automatiza a aplicação Todo List usada na Entrega 1. O projeto preserva a estrutura React + Vite, Express e SQLite e acrescenta suítes de unidade, API e interface, rastreabilidade, relatórios e pipeline.

O defeito **BUG-001** da Entrega 1 foi corrigido: a API agora rejeita prioridades diferentes de `low`, `medium` e `high` tanto no cadastro quanto na edição. Também foram definidos limites de 200 caracteres para título e 80 para categoria; ambos são aparados nas extremidades antes de persistir.

A checklist requisito a requisito está em [docs/checklist-entrega.md](docs/checklist-entrega.md).

## Pré-requisitos

- Node.js 22 ou superior e npm.
- Python 3.10 ou superior.
- Acesso à internet durante a primeira instalação, para baixar dependências e o Chromium do Playwright.
- No Linux, os pacotes de sistema usados pelo Chromium. Em GitHub Actions, a instalação automatizada usa `playwright install --with-deps chromium`.

## Instalação

Na raiz do repositório:

```sh
npm ci
npm run test:setup
```

`npm run test:setup` instala o Chromium em uma pasta temporária do sistema, cria `.venv` e instala `pytest`, `requests` e `pytest-html`. Não é necessário abrir terminais separados nem iniciar os servidores à mão.

## Executar as suítes

| Verificação | Comando | Relatórios/evidências |
|---|---|---|
| Unidade | `npm run test:unit` | `evidencias/execucao-unidade.log` |
| Cobertura | `npm run test:coverage` | `reports/coverage/` e `evidencias/execucao-cobertura.log` |
| API | `npm run test:api` | `reports/api/report.html`, `reports/api/junit.xml`, `reports/api/server.log`, `evidencias/execucao-api.log` |
| Interface | `npm run test:ui` | `reports/ui/html/`, `reports/ui/junit.xml`, capturas em `evidencias/ui/`, log em `evidencias/execucao-ui-auditoria.log` |
| Mutação | `npm run test:mutation` | `reports/mutation/mutation.html`, `reports/mutation/mutation.json`, `reports/mutation/score.txt` |
| Build da aplicação | `npm run build` | saída de produção em `client/dist/` |

O Playwright sobe o backend em `3101` e o frontend em `5173` via `webServer`. O pytest sobe o backend em `3102` se ele ainda não estiver ativo. Cada suíte usa um arquivo SQLite próprio sob `test-data/`; o banco de desenvolvimento `server/todos.db` não é usado pelos testes.

Os testes de interface limpam o SQLite antes de cada caso, usam seletores acessíveis ou `data-testid`, aguardam por asserções automáticas do Playwright e não usam esperas fixas. Cada caso aprovado grava uma captura em `evidencias/ui/`.

## Resultados desta revisão (09/12/2026)

| Suíte/verificação | Resultado observado | Tempo |
|---|---|---:|
| Unidade | 29/29 aprovados em 4 arquivos | 0,088 s |
| API | 25/25 aprovados; GET, POST, PUT, DELETE e reordenação | 0,41 s |
| Cobertura | 100% linhas/instruções/funções; 96,29% ramos | 0,098 s |
| Mutação | 168/178 mutantes mortos; score 94,38%; 10 sobreviventes | 5 s |
| Build | concluído com 40 módulos transformados | 0,192 s |
| Interface automatizada | Playwright descobriu 12 testes; 12 erros de inicialização do Chromium antes das asserções | 5,85 s |
| Interface manual após correção | 12 fluxos conferidos visualmente; registro em evidencias/validacao-visual-manual.md | — |

A execução automatizada de UI foi feita com Node 22 e os servidores de teste subiram corretamente. O Chromium foi encerrado pelo macOS com bootstrap_check_in ... Permission denied (1100), antes da abertura de qualquer página. Portanto, os 12 erros atuais do JUnit são erros de ambiente, não falhas funcionais nas asserções. O JUnit, o HTML e a saída completa desta tentativa estão em reports/ui/ e evidencias/execucao-ui-auditoria.log.

As 12 imagens em evidencias/ui/ são capturas de uma execução anterior, às 13h22 de 09/12/2026. Elas não pertencem à tentativa Playwright mais recente. A validação visual manual descrita acima ocorreu depois da correção de BUG-002 e não substitui uma execução automatizada aprovada. A suíte deve ser executada novamente em um computador ou runner que permita iniciar Chromium.

A checklist requisito a requisito está em [docs/checklist-entrega.md](docs/checklist-entrega.md).

## Rastreabilidade completa

<!-- TRACEABILITY_BEGIN -->

| ID | Arquivo | Teste automatizado | Entrega 1 | Requisito(s) |
|---|---|---|---|---|
| `UI-001` | `tests/ui/todo-flows.spec.ts` | CT-001 cadastra tarefa válida pela interface | CT-001 | REQ-001, REQ-005, REQ-006 |
| `UI-002` | `tests/ui/todo-flows.spec.ts` | CT-003 impede cadastro com título vazio ou só espaços | CT-003, EX-001 | REQ-001 |
| `UI-003` | `tests/ui/todo-flows.spec.ts` | CT-005 edita título e prioridade preservando a tarefa | CT-005 | REQ-002, REQ-006 |
| `UI-004` | `tests/ui/todo-flows.spec.ts` | CT-006 exclui tarefa e mantém a exclusão após recarregar | CT-006 | REQ-003, REQ-010 |
| `UI-005` | `tests/ui/todo-flows.spec.ts` | CT-007 e CT-008 conclui e reabre uma tarefa com persistência | CT-007, CT-008 | REQ-004, REQ-010 |
| `UI-006` | `tests/ui/todo-flows.spec.ts` | CT-009 cadastra categoria personalizada | CT-009 | REQ-005 |
| `UI-007` | `tests/ui/todo-flows.spec.ts` | CT-010 altera prioridade de High para Low em duas gravações | CT-010 | REQ-006 |
| `UI-008` | `tests/ui/todo-flows.spec.ts` | CT-011 pesquisa título por trecho e oculta os demais | CT-011 | REQ-007 |
| `UI-009` | `tests/ui/todo-flows.spec.ts` | CT-012 aplica filtros simultâneos de categoria e prioridade | CT-012 | REQ-008 |
| `UI-010` | `tests/ui/todo-flows.spec.ts` | CT-013 retorna lista vazia quando filtros não coincidem | CT-013 | REQ-008 |
| `UI-011` | `tests/ui/todo-flows.spec.ts` | CT-014 reordena tarefas e preserva ordem após reload | CT-014 | REQ-009, REQ-010 |
| `UI-012` | `tests/ui/todo-flows.spec.ts` | CT-015 persiste edição de título e prioridade após reload | CT-015 | REQ-002, REQ-006, REQ-010 |
| `API-001` | `tests/api/test_todos_api.py` | test_api_001_get_lists_json_todos | Novo | REQ-010 |
| `API-002` | `tests/api/test_todos_api.py` | test_ct002_post_uses_documented_defaults | CT-002 | REQ-001, REQ-006, REQ-010 |
| `API-003` | `tests/api/test_todos_api.py` | test_ct003_rejects_empty_title | CT-003 | REQ-001 |
| `API-004` | `tests/api/test_todos_api.py` | test_ct004_accepts_one_character_title | CT-004 | REQ-001 |
| `API-005` | `tests/api/test_todos_api.py` | test_ex001_rejects_whitespace_only_title | EX-001 | REQ-001 |
| `API-006` | `tests/api/test_todos_api.py` | test_ct005_put_updates_title_and_priority_without_changing_identity | CT-005 | REQ-002, REQ-006, REQ-010 |
| `API-007` | `tests/api/test_todos_api.py` | test_ex003_put_returns_404_for_missing_todo | EX-003 | REQ-002 |
| `API-008` | `tests/api/test_todos_api.py` | test_ct007_ct008_completion_transitions_persist | CT-007, CT-008 | REQ-004, REQ-010 |
| `API-009` | `tests/api/test_todos_api.py` | test_ct006_delete_removes_todo_from_listing | CT-006 | REQ-003, REQ-010 |
| `API-010` | `tests/api/test_todos_api.py` | test_api_002_delete_returns_404_for_missing_id | Novo | REQ-003 |
| `API-011` | `tests/api/test_todos_api.py` | test_ct010_priority_can_be_changed_sequentially | CT-010 | REQ-006 |
| `API-012` | `tests/api/test_todos_api.py` | test_ct011_get_search_matches_partial_title | CT-011 | REQ-007 |
| `API-013` | `tests/api/test_todos_api.py` | test_ct012_combined_category_and_priority_filters_match | CT-012 | REQ-008 |
| `API-014` | `tests/api/test_todos_api.py` | test_ct013_combined_filters_can_return_an_empty_list | CT-013 | REQ-008 |
| `API-015` | `tests/api/test_todos_api.py` | test_ct014_reorder_persists_requested_order | CT-014 | REQ-009, REQ-010 |
| `API-016` | `tests/api/test_todos_api.py` | test_api_003_reorder_rejects_wrong_shape_and_duplicate_ids | Novo | REQ-009 |
| `API-017` | `tests/api/test_todos_api.py` | test_api_004_malformed_json_has_json_error_body | Novo | REQ-001 |
| `API-018` | `tests/api/test_todos_api.py` | test_api_005_primitive_json_create_payload_returns_json_error | Novo | REQ-001 |
| `API-019` | `tests/api/test_bug_001.py` | test_ex002_rejects_unsupported_priority_bug_001 | EX-002, BUG-001 | REQ-006 |
| `API-020` | `tests/api/test_bug_001.py` | test_put_rejects_unsupported_priority | EX-002, BUG-001; extensão para PUT | REQ-006 |
| `API-021` | `tests/api/test_validation_limits.py` | test_create_trims_title_and_category | Novo | REQ-001, REQ-005 |
| `API-022` | `tests/api/test_validation_limits.py` | test_create_accepts_title_and_category_at_maximum_length | Novo; valor limite válido | REQ-001, REQ-005 |
| `API-023` | `tests/api/test_validation_limits.py` | test_create_rejects_title_above_maximum_length | Novo; limite + 1 | REQ-001 |
| `API-024` | `tests/api/test_validation_limits.py` | test_create_rejects_category_above_maximum_length | Novo; limite + 1 | REQ-005 |
| `API-025` | `tests/api/test_validation_limits.py` | test_update_rejects_whitespace_only_title | Novo | REQ-002 |
| `UT-001` | `tests/unit/todoValidation.test.js` | isAllowedPriority: aceita low | EX-002, BUG-001 | REQ-006 |
| `UT-002` | `tests/unit/todoValidation.test.js` | isAllowedPriority: aceita medium | EX-002, BUG-001 | REQ-006 |
| `UT-003` | `tests/unit/todoValidation.test.js` | isAllowedPriority: aceita high | EX-002, BUG-001 | REQ-006 |
| `UT-004` | `tests/unit/todoValidation.test.js` | isAllowedPriority: rejeita urgent | EX-002, BUG-001 | REQ-006 |
| `UT-005` | `tests/unit/todoValidation.test.js` | isAllowedPriority: rejeita string vazia | EX-002, BUG-001 | REQ-006 |
| `UT-006` | `tests/unit/todoValidation.test.js` | isAllowedPriority: rejeita HIGH | EX-002, BUG-001 | REQ-006 |
| `UT-007` | `tests/unit/todoValidation.test.js` | isAllowedPriority: rejeita null | EX-002, BUG-001 | REQ-006 |
| `UT-008` | `tests/unit/todoValidation.test.js` | isAllowedPriority: rejeita número | EX-002, BUG-001 | REQ-006 |
| `UT-009` | `tests/unit/todoValidation.test.js` | expõe conjunto canônico de prioridades | EX-002, BUG-001 | REQ-006 |
| `UT-010` | `tests/unit/todoValidation.test.js` | normaliza título/categoria e prioridade padrão | CT-002; complemento novo | REQ-001, REQ-005, REQ-006 |
| `UT-011` | `tests/unit/todoValidation.test.js` | aceita limites máximos de título e categoria | Novo; valor limite | REQ-001, REQ-005 |
| `UT-012` | `tests/unit/todoValidation.test.js` | rejeita títulos vazios, brancos ou acima do limite | CT-003, EX-001; limite novo | REQ-001 |
| `UT-013` | `tests/unit/todoValidation.test.js` | normaliza categoria e rejeita tipo/tamanho inválido | CT-009; limite novo | REQ-005 |
| `UT-014` | `tests/unit/todoValidation.test.js` | rejeita payload não objeto e prioridade inválida | EX-002, BUG-001; payload novo | REQ-001, REQ-006 |
| `UT-015` | `tests/unit/todoValidation.test.js` | preserva campos omitidos e normaliza conclusão | CT-005, CT-007, CT-008, CT-015 | REQ-002, REQ-004, REQ-010 |
| `UT-016` | `tests/unit/todoValidation.test.js` | rejeita título de edição vazio e conclusão inválida | CT-003; extensão nova | REQ-002, REQ-004 |
| `UT-017` | `tests/unit/todoFiltering.test.js` | retorna ordenação padrão sem filtros | Novo | REQ-010 |
| `UT-018` | `tests/unit/todoFiltering.test.js` | combina categoria, prioridade e busca parcial | CT-011, CT-012, CT-013 | REQ-007, REQ-008 |
| `UT-019` | `tests/unit/todoFiltering.test.js` | vincula metacaracteres SQL como parâmetros | Novo | REQ-007 |
| `UT-020` | `tests/unit/todoOrdering.test.js` | aceita sequência de IDs positivos | CT-014 | REQ-009 |
| `UT-021` | `tests/unit/todoOrdering.test.js` | aceita sequência vazia | Novo | REQ-009 |
| `UT-022` | `tests/unit/todoOrdering.test.js` | rejeita formato, IDs inválidos e duplicatas | Novo | REQ-009 |
| `UT-023` | `tests/unit/todoService.test.js` | cria tarefa normalizada e lê linha simulada | CT-002, CT-009 | REQ-001, REQ-005, REQ-006 |
| `UT-024` | `tests/unit/todoService.test.js` | não acessa banco após erro de validação | Novo | REQ-001, REQ-006 |
| `UT-025` | `tests/unit/todoService.test.js` | encaminha filtros como parâmetros SQL | CT-011, CT-012, CT-013 | REQ-007, REQ-008 |
| `UT-026` | `tests/unit/todoService.test.js` | atualiza campos e preserva os omitidos | CT-005, CT-015 | REQ-002, REQ-006, REQ-010 |
| `UT-027` | `tests/unit/todoService.test.js` | retorna null para atualização/exclusão inexistente | EX-003; exclusão nova | REQ-002, REQ-003 |
| `UT-028` | `tests/unit/todoService.test.js` | remove tarefa existente | CT-006 | REQ-003 |
| `UT-029` | `tests/unit/todoService.test.js` | reordena em transação e propaga falha do banco | CT-014; erro novo | REQ-009, REQ-010 |

<!-- TRACEABILITY_END -->

A matriz também está em [`docs/rastreabilidade.md`](docs/rastreabilidade.md) e no apêndice do relatório LaTeX.

## Defeitos e limitações

| ID | Descrição | Situação |
|---|---|---|
| BUG-001 | API aceitava priority: "urgent" no cadastro. | Corrigido e verificado via TDD no cadastro e na edição. |
| BUG-002 | O estado visual da conclusão podia aparentar reverter enquanto a API respondia. | Atualização otimista implementada em client/src/App.jsx; CT-007/CT-008 foram conferidos manualmente após recarga. A execução Playwright atual não iniciou Chromium e ainda precisa ser repetida. |
| Ambiente local | macOS bloqueou Chromium antes das asserções da suíte Playwright. | O JUnit registra 12 erros de inicialização, não reprovações funcionais. A execução de CI depende de remoto configurado e ainda não ocorreu. |

## Execução contínua

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) roda em `push` e `pull_request`: instala Node/Python, executa unidade e cobertura mínima, API e Playwright headless e publica `reports/` e `evidencias/` como artifact. A pipeline ainda não foi executada porque este repositório não tem remoto configurado.

## Histórico TDD

O histórico Git contém os ciclos Red → Green → Refactor de BUG-001 e da validação/sanitização. As saídas reais dos testes estão em `evidencias/tdd/`; a saída pedida de `git log --stat --oneline` está em `evidencias/tdd-git-log.txt`.

## Relatório

O pacote Overleaf está em [relatorio-latex.zip](relatorio-latex.zip); os fontes editáveis ficam em relatorio-latex/. O relatório registra métricas reais, BUG-001 e BUG-002, análise crítica, limitações e matriz de rastreabilidade. O texto foi atualizado nesta auditoria. Ainda faltam capturas reais dos relatórios de cobertura e mutação na pasta de figuras do pacote Overleaf; a versão final do ZIP deve ser refeita após incluí-las. A atividade atual especifica pdfLaTeX e BibTeX no Overleaf.

## Extras

1. **Testes de unidade (+0,5):** quatro módulos testados em `tests/unit/` (validação, filtros, ordenação e serviço). Execute com `npm run test:unit`.
2. **TDD (+0,5):** dois ciclos Red → Green → Refactor no histórico Git; evidências em `evidencias/tdd/` e `evidencias/tdd-git-log.txt`. Consulte com `git log --stat --oneline`.
3. **Cobertura de código (+0,5):** V8 cobre os módulos de domínio e serviço. HTML e resumo ficam em `reports/coverage/`. Execute com `npm run test:coverage`; o limite configurado é 70% para linhas, funções, instruções e ramos.
4. **Mocks/stubs (+0,25):** `tests/unit/todoService.test.js` usa um stub SQLite que valida chamadas, respostas, transações e erro simulado sem abrir um `.sqlite`.
5. **Pipeline de CI/CD (+0,75):** `.github/workflows/ci.yml` executa verificações em push/PR e publica artifacts. O badge está no topo; associe o remoto para ativá-lo.
6. **Mutation testing (+0,5):** Stryker Mutator atua nos cinco módulos listados em `stryker.config.json`; relatório HTML/JSON e score estão em `reports/mutation/`. Execute com `npm run test:mutation`.
7. **Relatório de qualidade (+0,5):** `docs/relatorio-qualidade.md` e o pacote `relatorio-latex/` consolidam resultados, defeitos, análise e rastreabilidade. Ainda faltam as capturas reais de cobertura e mutação exigidas na especificação detalhada; gere-as e refaça `relatorio-latex.zip` para concluir esse item.
