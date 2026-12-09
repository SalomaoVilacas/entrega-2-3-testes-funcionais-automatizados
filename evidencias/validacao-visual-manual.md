Validação visual manual posterior à correção de conclusão
Data: 09/12/2026
Ambiente: Todo List em http://127.0.0.1:5173, frontend Vite e backend de teste com SQLite separado.

Esta inspeção foi feita no navegador após atualizar o checkbox de forma otimista. Ela é um smoke test manual e não substitui o relatório Playwright.

- CT-001: cadastrada tarefa com título, categoria Faculdade e prioridade High.
- CT-003 / EX-001: título vazio e título composto só por espaços não criaram tarefa.
- CT-005: título e prioridade alterados; ID e categoria preservados; estado persistiu após recarga.
- CT-006: tarefa excluída e ausente após recarga.
- CT-007 / CT-008: tarefa marcada e conferida após recarga; depois reaberta e conferida novamente após recarga.
- CT-009: categoria personalizada Projetos apresentada na tarefa.
- CT-010: prioridade alterada sequencialmente de High para Low.
- CT-011: pesquisa parcial exibiu o título correspondente e ocultou o outro.
- CT-012: combinação de categoria e prioridade exibiu apenas a correspondência.
- CT-013: combinação sem correspondência exibiu lista vazia.
- CT-014: terceira tarefa arrastada para a primeira posição; nova ordem preservada após recarga.
- CT-015: título e prioridade atualizados; ID original preservado e alterações presentes após recarga.

As tarefas criadas para a inspeção foram removidas ao final. A tentativa Playwright executada nesta mesma auditoria está documentada separadamente em evidencias/execucao-ui-auditoria.log e reports/ui/junit.xml; ela descobriu 12 testes, mas o macOS encerrou Chromium antes da primeira página e das asserções.
