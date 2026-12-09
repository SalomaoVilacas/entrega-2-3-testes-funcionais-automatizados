# Relatório de qualidade

**Entrega Única (2+3) — Testes Funcionais Automatizados**  
Tópicos Especiais em Computação II — Verificação, Validação e Testes (ESTCMP069)  
UEA — Escola Superior de Tecnologia · Engenharia de Computação  
Aluno: Salomão Augusto Vilaça Corrêa · 09/12/2026

## Escopo e ambiente

A automação cobre a aplicação Todo List da Entrega 1. Os testes de API e de UI usam arquivos SQLite isolados do banco de desenvolvimento e limpam o estado antes de cada caso. Os testes unitários exercitam funções de domínio e o serviço com um stub de banco, sem abrir arquivo SQLite.

Ambiente registrado: macOS, Node.js 22 para a execução dos serviços com módulo SQLite nativo, Vitest 5.1.2, pytest 8.4.2, requests 2.32.5 e Playwright 1.65.2. A execução do Playwright iniciou backend e frontend isolados, mas o sistema encerrou Chromium antes de iniciar os testes funcionais.

## Resultados

| Verificação | Resultado | Duração observada |
|---|---|---:|
| Unidade | 29/29 aprovados em quatro arquivos | 0,088 s |
| API | 25/25 aprovados; cinco operações REST e cenários negativos | 0,41 s |
| Cobertura | 100% linhas, instruções e funções; 96,29% ramos | 0,098 s |
| Mutation testing | 168/178 mortos; 10 sobreviventes; score 94,38%; nenhum timeout ou erro | 5 s |
| Build | build Vite concluído; 40 módulos transformados | 0,192 s |
| UI automatizada, execução desta auditoria | 12 testes descobertos; 12 erros de inicialização do navegador; nenhuma asserção funcional executada | 5,85 s |
| UI manual posterior à correção | 12 fluxos conferidos visualmente, incluindo reload e reordenação | não cronometrado |

A execução API é registrada em reports/api/junit.xml e reports/api/report.html. Cobertura e mutação estão em reports/coverage/ e reports/mutation/. A saída de UI desta auditoria está em reports/ui/junit.xml, reports/ui/html/ e evidencias/execucao-ui-auditoria.log.

## Interface: distinção entre execuções

Uma tentativa anterior, registrada pelas 12 capturas de evidencias/ui/ datadas de 09/12/2026 às 13h22, foi descrita em uma versão preliminar do relatório como 11 de 12 cenários aprovados e uma ocorrência em CT-007/CT-008. O arquivo JUnit correspondente não é o relatório atual. As capturas anteriores não são usadas para afirmar aprovação da tentativa mais recente.

Durante esta auditoria, a suíte foi executada novamente com Node 22 e encontrou os 12 testes. Os servidores de teste ficaram disponíveis, mas o Chromium encerrou antes da primeira página, com bootstrap_check_in ... Permission denied (1100). Assim, o relatório atual marca 12 erros de inicialização, zero falhas de asserção e zero asserções executadas. Não é correto interpretar esse resultado como aprovação ou reprovação funcional dos 12 casos.

A causa observada é uma restrição do ambiente macOS ao iniciar o processo Chromium, fora do código de teste. Depois da correção descrita abaixo, os 12 fluxos foram percorridos manualmente no navegador com o banco isolado; o registro está em evidencias/validacao-visual-manual.md. Essa inspeção confirmou as ações e a persistência visível, mas não substitui uma execução Playwright.

## Defeitos

| Identificador | Comportamento encontrado | Correção | Verificação |
|---|---|---|---|
| BUG-001 / EX-002 | POST aceitava priority urgent; PUT não validava a prioridade. | Validação centralizada aceita apenas low, medium e high e responde HTTP 400 para os demais valores. | Ciclo TDD documentado, testes de API para criação e edição, testes unitários e evidências em evidencias/tdd/. |
| BUG-002 | O checkbox podia aparentar voltar ao valor anterior enquanto aguardava a API. | A interface atualiza o estado imediatamente e só o reverte se a gravação falhar. | CT-007/CT-008 conferidos manualmente após recarregar em ambos os estados. A reexecução Playwright permanece pendente por bloqueio do navegador. |

A validação também aparou espaços nas entradas, rejeitou título vazio em atualizações e definiu limites de 200 caracteres para título e 80 para categoria. São regras adicionais desta entrega.

## Rastreabilidade e isolamento

A matriz integral relaciona 12 testes UI, 25 testes API e 29 testes unitários aos CT-001 a CT-015, EX-001 a EX-003 e REQ-001 a REQ-010. Testes que ampliam a Entrega 1 estão marcados como novos. A matriz está no README.md, em docs/rastreabilidade.md e no apêndice do relatório LaTeX.

Os casos de UI e API reiniciam seu banco SQLite antes de cada teste; nenhum usa server/todos.db. A suíte de UI usa locators por papel acessível, placeholder, texto e data-testid, faz asserções explícitas e não contém waitForTimeout. API cobre listagem, criação, atualização, exclusão e reordenação, com status HTTP, formato JSON, persistência, erros e limites.

## Unidade, dublês e TDD

Há 29 testes unitários em quatro módulos de validação, filtragem, ordenação e serviço. O stub de tests/unit/todoService.test.js registra chamadas SQL e parâmetros, simula retornos e transações e injeta erros de banco sem acessar um arquivo SQLite.

O histórico da branch main registra dois ciclos Red → Green → Refactor: a correção do BUG-001 e a sanitização/validação de limites. As saídas de falha e aprovação estão em evidencias/tdd/, e a saída de git log --stat --oneline está em evidencias/tdd-git-log.txt.

## Cobertura e mutação

Nos cinco módulos medidos, a cobertura V8 foi de 83/83 linhas, 87/87 instruções, 20/20 funções e 52/54 ramos. Linhas, instruções, funções e ramos excedem o limiar configurado de 70%.

O Stryker gerou 178 mutantes, dos quais 168 foram mortos e dez sobreviveram, com score de 94,38%. Não houve mutantes sem cobertura, timeout ou erro. Os sobreviventes devem ser classificados: alguns podem ser equivalentes, enquanto outros sugerem asserções adicionais. A pontuação não mede cobertura funcional completa.

## CI/CD e estado do repositório

O workflow .github/workflows/ci.yml está configurado para push e pull request. Ele instala Node e Python, executa unidade, cobertura, API e UI headless e publica reports/ e evidencias/ como artefato. Não há remoto GitHub configurado; portanto, não há execução remota, badge funcional ou prova de que o workflow passou em runner Linux.

## Análise crítica e pendências

A camada unitária é rápida e usa stub; a API valida contratos HTTP e persistência; a UI contém os percursos críticos, mas sua execução automatizada mais recente não ultrapassou a inicialização do navegador. Os resultados unitários, de API, cobertura e mutação são reproduzíveis e estão acompanhados por artefatos.

Para concluir a validação, falta executar npm run test:ui em ambiente com Chromium disponível e guardar a saída aprovada; configurar um remoto acessível ao professor, atualizar a badge e confirmar a CI; e incluir no pacote Overleaf capturas reais dos relatórios de cobertura e mutação. O pacote LaTeX deve ser recompilado depois da atualização das métricas. A checklist integral fica em docs/checklist-entrega.md.
