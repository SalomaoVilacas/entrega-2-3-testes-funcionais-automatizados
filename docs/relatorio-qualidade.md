# Relatório de qualidade

**Entrega Única (2+3) — Testes Funcionais Automatizados**  
Tópicos Especiais em Computação II — Verificação, Validação e Testes (ESTCMP069)  
UEA — Escola Superior de Tecnologia · Engenharia de Computação  
Aluno: Salomão Augusto Vilaça Corrêa · 09/12/2026

## Escopo e ambiente

A automação cobre o Todo List da Entrega 1. Os testes de API e UI usam bancos SQLite diferentes do banco de desenvolvimento e limpam os dados antes de cada caso. Os testes unitários usam funções de domínio e um stub do banco, sem acessar um arquivo SQLite.

O ambiente usado para as execuções registradas nesta pasta foi macOS, Node.js 24.22.3, Vitest 5.1.2, `pytest` 8.4.2, `requests` 2.32.5 e Playwright 1.65.2. O ambiente tinha uma particularidade do runtime Node embutido no aplicativo e uma restrição do macOS para iniciar navegadores locais. Para executar os serviços que carregam o módulo nativo SQLite, foi usado um executável temporário de Node fora do aplicativo; os arquivos do aplicativo e a configuração padrão do projeto não dependem desse executável temporário.

## Resultados observados

| Suíte | Casos | Resultado | Duração |
|---|---:|---|---:|
| Unidade | 29 | 29 aprovados | 0,088 s |
| API | 25 | 25 aprovados | 0,41 s |
| Interface | 12 | 12 tentativas de inicialização; 0 asserções executadas | Cerca de 10 s para a tentativa completa |
| Cobertura | 5 módulos | 100% linhas, instruções e funções; 96,29% ramos | 0,098 s |
| Mutation testing | 178 mutantes | 168 mortos, 10 sobreviventes; score 94,38%; 0 timeout/erro | 5 s |

Os logs de unidade, API, UI, cobertura e mutação estão em `evidencias/execucao-*.log`. Os relatórios HTML e XML ficam em `reports/`. A cobertura está em `reports/coverage/`; os arquivos `summary.txt` e `score.txt` condensam as métricas.

### Limitação da execução de UI

O Playwright iniciou os servidores isolados e descobriu os 12 cenários, mas o macOS encerrou Chromium com `bootstrap_check_in ... Permission denied`; Firefox e WebKit também foram encerrados pelo ambiente antes de abrir uma página. Por isso, as 12 asserções funcionais de UI não foram executadas nesta sessão. O relatório `reports/ui/` conserva a saída real dessa tentativa. Não foram criadas capturas de tela de testes aprovados, pois nenhum navegador chegou ao estado de página aberta.

O workflow `.github/workflows/ci.yml` instala Chromium com as dependências do runner Ubuntu e executa a suíte headless em push e pull request. A execução remota não foi iniciada: o repositório local não tem remoto GitHub configurado. Portanto, o estado da pipeline ainda precisa ser confirmado no primeiro push.

## Defeito da Entrega 1

| Identificador | Comportamento encontrado | Correção | Verificação |
|---|---|---|---|
| BUG-001 / EX-002 | `POST /api/todos` aceitava `priority: "urgent"` com HTTP 201; `PUT` também não validava o campo. | Validação centralizada rejeita prioridade fora de `low`, `medium` e `high` com HTTP 400 antes de tocar no banco. | Testes API do ciclo Red e Green, testes unitários e relatório final; commits `test(red)`, `feat(green)` e `refactor`. |

Também foram acrescentadas regras para aparar espaços em título e categoria, rejeitar título vazio na atualização e limitar título a 200 caracteres e categoria a 80. Esses cenários são melhorias definidas nesta entrega, não defeitos registrados na Entrega 1.

## Pirâmide e isolamento

A suíte tem uma base unitária rápida para validar regras puras e interações do serviço; uma camada de API exercita HTTP, validação e persistência SQLite; e 12 fluxos Playwright verificam ações críticas do usuário. Essa distribuição deixa validações de muitos valores na camada mais rápida e reserva os fluxos de navegador para integração entre frontend e backend.

O serviço recebe a dependência de banco por parâmetro. `tests/unit/todoService.test.js` usa um stub que registra SQL e parâmetros, simula retornos e transações e injeta uma falha de banco. Assim, as regras do serviço são verificadas sem abrir `.sqlite`.

## Cobertura e eficácia por mutação

Os cinco módulos incluídos na cobertura somaram 83/83 linhas, 87/87 instruções e 20/20 funções. Foram cobertos 52 de 54 ramos. A meta configurada no Vitest é 70% para linhas, instruções, funções e ramos; os resultados observados superaram o limite.

O Stryker gerou 178 mutantes: 168 foram mortos e 10 sobreviveram, resultando em 94,38%. Não houve mutantes sem cobertura, timeout ou erro. O score mostra que a suíte detectou a maioria das alterações comportamentais injetadas nos módulos testados. Os sobreviventes indicam limites ainda presentes: alguns são semanticamente equivalentes, e outros apontam casos de atualização que podem receber asserções mais específicas. O score não representa cobertura funcional total nem elimina a necessidade de validar a UI em um navegador executável.

## Análise crítica e melhorias futuras

As execuções de API e unidade foram determinísticas e independentes, com respostas HTTP, contratos JSON, cenários negativos, limites e estado SQLite conferidos. Os testes unitários cobrem mais de três módulos e isolam a dependência externa do banco. Os ciclos TDD têm commits reais, cada um associado à saída de execução armazenada.

A principal lacuna deste registro é a ausência de resultados funcionais de UI: os testes estão implementados e configurados, mas o host não permitiu a inicialização do navegador. A próxima verificação deve executar `npm run test:ui` em runner com navegador compatível e confirmar os 12 casos, capturas, JUnit e HTML aprovados. Depois que o repositório tiver remoto, também deve ser observado o resultado da pipeline e o badge atualizado. Como melhoria adicional, devem ser revisados os 10 mutantes sobreviventes e adicionadas asserções para os casos que não forem equivalentes.
