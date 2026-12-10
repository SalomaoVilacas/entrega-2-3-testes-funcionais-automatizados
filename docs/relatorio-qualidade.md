# Relatório de qualidade

**Entrega Única (2+3) — Testes Funcionais Automatizados**  
Tópicos Especiais em Computação II — Verificação, Validação e Testes (ESTCMP069)  
UEA — Escola Superior de Tecnologia · Engenharia de Computação  
Aluno: Salomão Augusto Vilaça Corrêa · 09/12/2026

## Escopo e ambiente

A automação cobre a aplicação Todo List da Entrega 1. Os testes de API e de UI usam arquivos SQLite isolados do banco de desenvolvimento e limpam o estado antes de cada caso. Os testes unitários exercitam funções de domínio e o serviço com um stub de banco, sem abrir arquivo SQLite.

Ambiente registrado: macOS, Node.js 22, Vitest 5.1.2, pytest 8.4.2, requests 2.32.5 e Playwright 1.65.2. A execução Playwright atual registra 12 casos aprovados. Uma tentativa anterior foi interrompida na inicialização do Chromium, antes das asserções; seu log está identificado como histórico. O GitHub Actions também concluiu com sucesso em runner headless.

## Resultados

| Verificação | Resultado | Duração observada |
|---|---|---:|
| Unidade | 29/29 aprovados em quatro arquivos | 0,119 s |
| API | 25/25 aprovados; cinco operações REST e cenários negativos | 0,18 s |
| Cobertura | 100% linhas, instruções e funções; 96,29% ramos | 0,173 s |
| Teste de mutação | 168/178 mortos; 10 sobreviventes; escore 94,38%; nenhum timeout ou erro | 6 s |
| Build | build Vite concluído; 40 módulos transformados | 0,290 s |
| UI automatizada | 12/12 aprovados, sem falhas ou erros; uma tentativa anterior foi bloqueada antes das asserções | 5,963 s na execução aprovada |
| GitHub Actions | Quality checks #1, commit 16e2db5, aprovado | 1 min 42 s |

A execução API está em reports/api/junit.xml e reports/api/report.html. Cobertura e mutação estão em reports/coverage/ e reports/mutation/. A execução aprovada atual está em `reports/ui/junit.xml` e `reports/ui/html/`, com capturas em `evidencias/ui/`. O log histórico `evidencias/execucao-ui.log` registra uma tentativa anterior interrompida; não é evidência de aprovação. A captura do GitHub Actions está em `evidencias/ci-github-actions.png`.

## Execução da interface

A execução atual passou 12/12 casos. O log `evidencias/execucao-ui.log` registra uma tentativa anterior bloqueada antes das asserções e não representa o resultado atual.


## Defeitos

| Identificador | Comportamento encontrado | Correção | Verificação |
|---|---|---|---|
| BUG-001 / EX-002 | POST aceitava priority urgent; PUT não validava a prioridade. | Validação centralizada aceita apenas low, medium e high e responde HTTP 400 para os demais valores. | Ciclo TDD documentado, testes de API para criação e edição, testes unitários e evidências em evidencias/tdd/. |
| BUG-002 | Checkbox podia aparentar voltar enquanto aguardava a API. | Atualização imediata e reversão somente em falha. | CT-007/CT-008 passaram no Playwright; capturas atuais em evidencias/ui/. |

A validação também aparou espaços nas entradas, rejeitou título vazio em atualizações e definiu limites de 200 caracteres para título e 80 para categoria. São regras adicionais desta entrega.

## Rastreabilidade e isolamento

A matriz integral relaciona 12 testes UI, 25 testes API e 29 testes unitários aos CT-001 a CT-015, EX-001 a EX-003 e REQ-001 a REQ-010. Testes que ampliam a Entrega 1 estão marcados como novos. A matriz está no `README.md` e em `docs/rastreabilidade.md`.

Os casos de UI e API reiniciam seu banco SQLite antes de cada teste; nenhum usa server/todos.db. A suíte de UI usa seletores por papel acessível, texto de placeholder, texto visível e `data-testid`, faz asserções explícitas e não contém esperas fixas. A API cobre listagem, criação, atualização, exclusão e reordenação, com status HTTP, formato JSON, persistência, erros e limites.

## Unidade, dublês e TDD

Há 29 testes unitários em quatro módulos de validação, filtragem, ordenação e serviço. O stub de tests/unit/todoService.test.js registra chamadas SQL e parâmetros, simula retornos e transações e injeta erros de banco sem acessar um arquivo SQLite.

O histórico da branch main registra dois ciclos Red → Green → Refactor: a correção do BUG-001 e a sanitização/validação de limites. As saídas de falha e aprovação estão em evidencias/tdd/, e a saída de git log --stat --oneline está em evidencias/tdd-git-log.txt.

## Cobertura e mutação

Nos cinco módulos medidos, a cobertura V8 foi de 83/83 linhas, 87/87 instruções, 20/20 funções e 52/54 ramos. Linhas, instruções, funções e ramos excedem o limiar configurado de 70%.

O Stryker gerou 178 mutantes, dos quais 168 foram mortos e dez sobreviveram, com escore de 94,38%. Não houve mutantes sem cobertura, timeout ou erro. Os sobreviventes devem ser classificados: alguns podem ser equivalentes, enquanto outros sugerem asserções adicionais. A pontuação não mede cobertura funcional completa.

## CI/CD e estado do repositório

O workflow .github/workflows/ci.yml executa em push e pull request, roda unidade, cobertura, API e UI e publica artefatos. A captura do GitHub Actions registra a aprovação de Quality checks #1 na branch `main`, commit `16e2db5`, em 1 min 42 s; a imagem está em `evidencias/ci-github-actions.png`.

## Análise crítica e pendências

Unidade, API e UI passaram. A tentativa anterior de UI foi bloqueada antes das asserções por uma restrição de inicialização do Chromium no macOS; a execução atual passou 12/12. Cobertura e mutação complementam os resultados, com escopo limitado aos módulos medidos e dez mutantes sobreviventes.

Os relatórios HTML, dados e logs das execuções permanecem em `reports/` e `evidencias/`.
