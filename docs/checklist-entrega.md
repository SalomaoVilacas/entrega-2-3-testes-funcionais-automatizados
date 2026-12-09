# Checklist da Entrega Única (2+3)

Fonte principal: atividade-2.pdf, que substitui a divisão antiga das Entregas 2 e 3. O plano de ensino serve como contexto da disciplina; quando diverge da atividade atualizada, prevalece a atividade-2.pdf. A solicitação detalhada do trabalho também pede todos os sete extras e os fluxos CT/EX da Entrega 1.

Legenda: ✅ implementado e verificado; 🟡 implementado, com verificação ou evidência pendente; ❌ ausente.

## Requisitos obrigatórios da atividade

| Estado | Pedido | Implementação e evidência |
|---|---|---|
| 🟡 | Suíte de UI com pelo menos três fluxos críticos | Há 12 cenários Playwright em tests/ui/todo-flows.spec.ts, abrangendo CT-001, CT-003 e CT-005 a CT-015. A configuração sobe backend e frontend automaticamente, usa SQLite de teste isolado, gera HTML/JUnit e não usa esperas fixas. A execução local mais recente descobriu os 12 testes, mas o macOS encerrou Chromium antes das asserções. Os fluxos foram verificados manualmente após a correção visual de conclusão; registro em evidencias/validacao-visual-manual.md. É necessária uma execução Playwright aprovada em runner com navegador funcional. |
| ✅ | API com pelo menos cinco operações, verificando status, JSON e erro | 25 testes pytest/requests aprovados. A suíte cobre GET, POST, PUT por ID, DELETE por ID e PUT de reordenação, com casos positivos, negativos e limites. Relatórios: reports/api/report.html e reports/api/junit.xml. |
| ✅ | Matriz de rastreabilidade entre automação, Entrega 1 e requisitos | README.md, docs/rastreabilidade.md e apêndice do relatório identificam 12 testes UI, 25 API e 29 unitários, ligando cada um a CT/EX ou marcando-o como novo e associando REQ-001 a REQ-010. |
| ✅ | README com pré-requisitos, instalação e comandos para cada suíte | README.md descreve Node, Python, instalação, preparação automática, comandos de unidade, cobertura, API, UI e mutação. Os servidores e bancos de teste são preparados pelos scripts; não há terminal extra obrigatório. |
| 🟡 | Evidência real de execução por relatório, log ou captura por teste | Unidade, API, cobertura e mutação têm relatórios e logs. Existem 12 capturas de UI de uma execução anterior, datadas de 09/12/2026 às 13h22. A execução Playwright mais recente desta auditoria ficou registrada em reports/ui/junit.xml e evidencias/execucao-ui-auditoria.log com 12 erros de inicialização do Chromium, sem asserções funcionais. A captura antiga não deve ser confundida com o resultado dessa nova tentativa. |
| 🟡 | Repositório Git acessível ao professor e execução reproduzível | O Git local contém o projeto, as suítes e commits TDD. A branch main tem mensagens em português. Não há remoto GitHub configurado; por isso, o repositório ainda não está acessível ao professor, o badge é um marcador e a pipeline não tem execução remota registrada. Falta configurar/publicar o remoto, compartilhar o link e verificar a CI. |

## Critérios de qualidade

| Estado | Critério | Resultado |
|---|---|---|
| ✅ | Testes independentes e estado limpo por caso | A UI limpa test-data/ui.sqlite antes de cada teste. A API limpa test-data/api.sqlite antes de cada teste. As suítes não usam server/todos.db. |
| ✅ | Sem esperas fixas na UI | Não há waitForTimeout nos testes de interface; as sincronizações usam asserções e condições do Playwright. |
| ✅ | Seletores resilientes e asserções explícitas | Os casos usam papéis acessíveis, placeholders, texto e data-testid. |
| ✅ | Cenários negativos e limites | API, unidade e UI cobrem títulos vazios/em branco, prioridade inválida, IDs inexistentes, payload malformado, limites de tamanho e filtros sem correspondência. |
| ✅ | Reprodutibilidade sem passos manuais escondidos | npm run test:setup prepara Chromium e dependências Python; Playwright e pytest iniciam serviços e selecionam bancos de teste separados. |

## Sete extras solicitados

| Estado | Extra | Evidência |
|---|---|---|
| ✅ | Testes de unidade (+0,5) | 29 testes Vitest em quatro módulos distintos; npm run test:unit. |
| ✅ | TDD (+0,5) | Dois ciclos Red → Green → Refactor em commits reais: BUG-001 e sanitização/limites. Logs em evidencias/tdd/ e histórico em evidencias/tdd-git-log.txt. |
| ✅ | Cobertura (+0,5) | V8: 100% linhas, instruções e funções; 96,29% ramos, acima do mínimo de 70%. Relatórios em reports/coverage/. |
| ✅ | Mocks/stubs (+0,25) | tests/unit/todoService.test.js usa stub do banco e verifica chamadas, respostas, transações e falha sem abrir SQLite. |
| 🟡 | CI/CD e badge (+0,75) | .github/workflows/ci.yml implementa push/PR, unidades, cobertura, API, UI e upload de artifacts. A execução e o badge não podem ser confirmados sem remoto GitHub. |
| ✅ | Mutation testing (+0,5) | Stryker: 168/178 mutantes mortos; 94,38%. Relatório HTML/JSON e score em reports/mutation/. |
| 🟡 | Relatório de qualidade e pacote Overleaf (+0,5) | Fontes, matriz e pacote ZIP existem. O texto foi atualizado para separar a correção de CT-007/CT-008 da execução Playwright bloqueada. A especificação detalhada também pede capturas reais dos relatórios de cobertura e mutação no pacote; elas ainda não estão presentes em relatorio-latex/figuras/. |

## Defeitos e correções observadas

- BUG-001 (Entrega 1): prioridade urgent era aceita na API. Corrigido com validação de domínio e ciclos TDD; testes de criação e edição rejeitam a prioridade inválida.
- BUG-002 (encontrado durante a automação): o checkbox de conclusão podia aparentar voltar ao estado anterior enquanto aguardava a resposta da API. A interface agora atualiza de forma otimista e reverte apenas se a gravação falhar. CT-007/CT-008 foram conferidos manualmente após a correção, inclusive depois de recarregar a página. A nova execução automatizada Playwright não chegou a avaliar o caso porque Chromium não iniciou neste macOS.

## Pendências para declarar entrega concluída

1. Executar npm run test:ui em um computador ou runner Linux que permita iniciar Chromium e guardar o JUnit/HTML/capturas aprovados.
2. Configurar um remoto GitHub, corrigir o endereço da badge, publicar a branch e confirmar a execução da CI; tornar o repositório público ou convidar o professor.
3. Incluir no pacote Overleaf capturas reais dos relatórios de cobertura e mutação, atualizar os resultados do relatório para separar execução automatizada de validação manual e recompilar o ZIP.
4. Enviar o link do repositório pelo Google Classroom. A atividade atualizada informa que não haverá apresentação oral.
