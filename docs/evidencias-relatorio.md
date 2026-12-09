# Passo a passo: evidências do relatório

Este guia separa evidências geradas automaticamente das capturas visuais que ainda devem ser colocadas no pacote LaTeX.

## 1. Confirmar e gerar os resultados

Na raiz do projeto, execute:

    npm run test:unit
    npm run test:api
    npm run test:ui
    npm run test:coverage
    npm run test:mutation
    npm run build

Confira os artefatos:

- Unidade: reports/coverage/index.html e resumo textual; saída da suíte em evidencias/execucao-unidade.log.
- API: reports/api/report.html e reports/api/junit.xml.
- Interface: reports/ui/html/ e reports/ui/junit.xml. A execução aprovada atual tem 12 casos, zero falhas e zero erros. O Playwright grava capturas em evidencias/ui/.
- Cobertura: reports/coverage/index.html; confira as porcentagens de linhas, instruções, funções e ramos.
- Mutação: reports/mutation/mutation.html e reports/mutation/score.txt; confira o score de mutantes mortos.

## 2. Capturar resultados das suítes e relatórios

As capturas individuais Playwright já são geradas em evidencias/ui/. Para uma imagem geral dos resultados de unidade, deixe o terminal visível após npm run test:unit, com a linha final de aprovados; use Shift-Command-4 no macOS e salve em relatorio-latex/figuras/execucao-unidade.png. Para a API, abra reports/api/report.html e capture o resumo de pytest com os testes aprovados, salvando em relatorio-latex/figuras/execucao-api.png. Para a UI, use as capturas automatizadas atuais de evidencias/ui/ e o resumo JUnit 12/12; a captura Actions verde já está em figuras/ci-github-actions.png.

Abra os relatórios HTML no navegador, a partir da raiz do projeto:

    open reports/coverage/index.html
    open reports/mutation/mutation.html

Na cobertura, deixe visível o resumo geral com as porcentagens. Na mutação, deixe visível o score e o resumo dos mutantes. Use Shift-Command-4 no macOS e selecione a área do relatório. Salve as imagens com estes nomes:

    relatorio-latex/figuras/relatorio-cobertura.png
    relatorio-latex/figuras/relatorio-mutacao.png

As capturas precisam mostrar o relatório original e os valores completos. Guarde também cópias originais em evidencias/, se desejar. Não redesenhe os gráficos nem altere os números.

## 3. Conferir as evidências já disponíveis

- Interface: confira as 12 capturas em evidencias/ui/ e JUnit em reports/ui/junit.xml.
- GitHub Actions: evidencias/ci-github-actions.png mostra Quality checks #1 aprovado no commit 16e2db5.
- API, unidade, cobertura e mutação: preserve os relatórios e logs gerados pelos comandos.
- A tentativa antiga bloqueada de UI fica em evidencias/execucao-ui-auditoria.log; use o JUnit atual para registrar o resultado aprovado.

## 4. Atualizar e compilar o relatório

Depois de salvar as duas imagens, inclua-as em relatorio-latex/secoes/07_resultados_extras_qualidade.tex, com legendas “Relatório de cobertura V8” e “Resumo de mutação do Stryker”. Confira os resultados, as legendas e as referências às figuras.

Recrie o pacote ZIP com main.tex na raiz do arquivo:

    rm -f relatorio-latex.zip
    (cd relatorio-latex && zip -r ../relatorio-latex.zip .)

No Overleaf, importe o ZIP atualizado, compile com pdfLaTeX/BibTeX e confira capa, resumo, tabelas, figuras, referências e paginação. Baixe e guarde o PDF final.

## 5. Fechar a entrega

Confirme que o professor pode abrir o repositório GitHub (público ou convite aceito) e envie o link no Google Classroom. A atividade atualizada não prevê apresentação oral.
