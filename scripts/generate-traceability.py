from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
rows = []


def add(identifier, file, name, manual, requirements):
    rows.append((identifier, file, name, manual, requirements))


ui_file = "tests/ui/todo-flows.spec.ts"
ui_tests = [
    ("UI-001", "CT-001 cadastra tarefa válida pela interface", "CT-001", "REQ-001, REQ-005, REQ-006"),
    ("UI-002", "CT-003 impede cadastro com título vazio ou só espaços", "CT-003, EX-001", "REQ-001"),
    ("UI-003", "CT-005 edita título e prioridade preservando a tarefa", "CT-005", "REQ-002, REQ-006"),
    ("UI-004", "CT-006 exclui tarefa e mantém a exclusão após recarregar", "CT-006", "REQ-003, REQ-010"),
    ("UI-005", "CT-007 e CT-008 conclui e reabre uma tarefa com persistência", "CT-007, CT-008", "REQ-004, REQ-010"),
    ("UI-006", "CT-009 cadastra categoria personalizada", "CT-009", "REQ-005"),
    ("UI-007", "CT-010 altera prioridade de High para Low em duas gravações", "CT-010", "REQ-006"),
    ("UI-008", "CT-011 pesquisa título por trecho e oculta os demais", "CT-011", "REQ-007"),
    ("UI-009", "CT-012 aplica filtros simultâneos de categoria e prioridade", "CT-012", "REQ-008"),
    ("UI-010", "CT-013 retorna lista vazia quando filtros não coincidem", "CT-013", "REQ-008"),
    ("UI-011", "CT-014 reordena tarefas e preserva ordem após reload", "CT-014", "REQ-009, REQ-010"),
    ("UI-012", "CT-015 persiste edição de título e prioridade após reload", "CT-015", "REQ-002, REQ-006, REQ-010"),
]
for test in ui_tests:
    add(test[0], ui_file, test[1], test[2], test[3])


api_tests = [
    ("API-001", "tests/api/test_todos_api.py", "test_api_001_get_lists_json_todos", "Novo", "REQ-010"),
    ("API-002", "tests/api/test_todos_api.py", "test_ct002_post_uses_documented_defaults", "CT-002", "REQ-001, REQ-006, REQ-010"),
    ("API-003", "tests/api/test_todos_api.py", "test_ct003_rejects_empty_title", "CT-003", "REQ-001"),
    ("API-004", "tests/api/test_todos_api.py", "test_ct004_accepts_one_character_title", "CT-004", "REQ-001"),
    ("API-005", "tests/api/test_todos_api.py", "test_ex001_rejects_whitespace_only_title", "EX-001", "REQ-001"),
    ("API-006", "tests/api/test_todos_api.py", "test_ct005_put_updates_title_and_priority_without_changing_identity", "CT-005", "REQ-002, REQ-006, REQ-010"),
    ("API-007", "tests/api/test_todos_api.py", "test_ex003_put_returns_404_for_missing_todo", "EX-003", "REQ-002"),
    ("API-008", "tests/api/test_todos_api.py", "test_ct007_ct008_completion_transitions_persist", "CT-007, CT-008", "REQ-004, REQ-010"),
    ("API-009", "tests/api/test_todos_api.py", "test_ct006_delete_removes_todo_from_listing", "CT-006", "REQ-003, REQ-010"),
    ("API-010", "tests/api/test_todos_api.py", "test_api_002_delete_returns_404_for_missing_id", "Novo", "REQ-003"),
    ("API-011", "tests/api/test_todos_api.py", "test_ct010_priority_can_be_changed_sequentially", "CT-010", "REQ-006"),
    ("API-012", "tests/api/test_todos_api.py", "test_ct011_get_search_matches_partial_title", "CT-011", "REQ-007"),
    ("API-013", "tests/api/test_todos_api.py", "test_ct012_combined_category_and_priority_filters_match", "CT-012", "REQ-008"),
    ("API-014", "tests/api/test_todos_api.py", "test_ct013_combined_filters_can_return_an_empty_list", "CT-013", "REQ-008"),
    ("API-015", "tests/api/test_todos_api.py", "test_ct014_reorder_persists_requested_order", "CT-014", "REQ-009, REQ-010"),
    ("API-016", "tests/api/test_todos_api.py", "test_api_003_reorder_rejects_wrong_shape_and_duplicate_ids", "Novo", "REQ-009"),
    ("API-017", "tests/api/test_todos_api.py", "test_api_004_malformed_json_has_json_error_body", "Novo", "REQ-001"),
    ("API-018", "tests/api/test_todos_api.py", "test_api_005_primitive_json_create_payload_returns_json_error", "Novo", "REQ-001"),
    ("API-019", "tests/api/test_bug_001.py", "test_ex002_rejects_unsupported_priority_bug_001", "EX-002, BUG-001", "REQ-006"),
    ("API-020", "tests/api/test_bug_001.py", "test_put_rejects_unsupported_priority", "EX-002, BUG-001; extensão para PUT", "REQ-006"),
    ("API-021", "tests/api/test_validation_limits.py", "test_create_trims_title_and_category", "Novo", "REQ-001, REQ-005"),
    ("API-022", "tests/api/test_validation_limits.py", "test_create_accepts_title_and_category_at_maximum_length", "Novo; valor limite válido", "REQ-001, REQ-005"),
    ("API-023", "tests/api/test_validation_limits.py", "test_create_rejects_title_above_maximum_length", "Novo; limite + 1", "REQ-001"),
    ("API-024", "tests/api/test_validation_limits.py", "test_create_rejects_category_above_maximum_length", "Novo; limite + 1", "REQ-005"),
    ("API-025", "tests/api/test_validation_limits.py", "test_update_rejects_whitespace_only_title", "Novo", "REQ-002"),
]
for test in api_tests:
    add(*test)


unit_tests = [
    ("UT-001", "tests/unit/todoValidation.test.js", "isAllowedPriority: aceita low", "EX-002, BUG-001", "REQ-006"),
    ("UT-002", "tests/unit/todoValidation.test.js", "isAllowedPriority: aceita medium", "EX-002, BUG-001", "REQ-006"),
    ("UT-003", "tests/unit/todoValidation.test.js", "isAllowedPriority: aceita high", "EX-002, BUG-001", "REQ-006"),
    ("UT-004", "tests/unit/todoValidation.test.js", "isAllowedPriority: rejeita urgent", "EX-002, BUG-001", "REQ-006"),
    ("UT-005", "tests/unit/todoValidation.test.js", "isAllowedPriority: rejeita string vazia", "EX-002, BUG-001", "REQ-006"),
    ("UT-006", "tests/unit/todoValidation.test.js", "isAllowedPriority: rejeita HIGH", "EX-002, BUG-001", "REQ-006"),
    ("UT-007", "tests/unit/todoValidation.test.js", "isAllowedPriority: rejeita null", "EX-002, BUG-001", "REQ-006"),
    ("UT-008", "tests/unit/todoValidation.test.js", "isAllowedPriority: rejeita número", "EX-002, BUG-001", "REQ-006"),
    ("UT-009", "tests/unit/todoValidation.test.js", "expõe conjunto canônico de prioridades", "EX-002, BUG-001", "REQ-006"),
    ("UT-010", "tests/unit/todoValidation.test.js", "normaliza título/categoria e prioridade padrão", "CT-002; complemento novo", "REQ-001, REQ-005, REQ-006"),
    ("UT-011", "tests/unit/todoValidation.test.js", "aceita limites máximos de título e categoria", "Novo; valor limite", "REQ-001, REQ-005"),
    ("UT-012", "tests/unit/todoValidation.test.js", "rejeita títulos vazios, brancos ou acima do limite", "CT-003, EX-001; limite novo", "REQ-001"),
    ("UT-013", "tests/unit/todoValidation.test.js", "normaliza categoria e rejeita tipo/tamanho inválido", "CT-009; limite novo", "REQ-005"),
    ("UT-014", "tests/unit/todoValidation.test.js", "rejeita payload não objeto e prioridade inválida", "EX-002, BUG-001; payload novo", "REQ-001, REQ-006"),
    ("UT-015", "tests/unit/todoValidation.test.js", "preserva campos omitidos e normaliza conclusão", "CT-005, CT-007, CT-008, CT-015", "REQ-002, REQ-004, REQ-010"),
    ("UT-016", "tests/unit/todoValidation.test.js", "rejeita título de edição vazio e conclusão inválida", "CT-003; extensão nova", "REQ-002, REQ-004"),
    ("UT-017", "tests/unit/todoFiltering.test.js", "retorna ordenação padrão sem filtros", "Novo", "REQ-010"),
    ("UT-018", "tests/unit/todoFiltering.test.js", "combina categoria, prioridade e busca parcial", "CT-011, CT-012, CT-013", "REQ-007, REQ-008"),
    ("UT-019", "tests/unit/todoFiltering.test.js", "vincula metacaracteres SQL como parâmetros", "Novo", "REQ-007"),
    ("UT-020", "tests/unit/todoOrdering.test.js", "aceita sequência de IDs positivos", "CT-014", "REQ-009"),
    ("UT-021", "tests/unit/todoOrdering.test.js", "aceita sequência vazia", "Novo", "REQ-009"),
    ("UT-022", "tests/unit/todoOrdering.test.js", "rejeita formato, IDs inválidos e duplicatas", "Novo", "REQ-009"),
    ("UT-023", "tests/unit/todoService.test.js", "cria tarefa normalizada e lê linha simulada", "CT-002, CT-009", "REQ-001, REQ-005, REQ-006"),
    ("UT-024", "tests/unit/todoService.test.js", "não acessa banco após erro de validação", "Novo", "REQ-001, REQ-006"),
    ("UT-025", "tests/unit/todoService.test.js", "encaminha filtros como parâmetros SQL", "CT-011, CT-012, CT-013", "REQ-007, REQ-008"),
    ("UT-026", "tests/unit/todoService.test.js", "atualiza campos e preserva os omitidos", "CT-005, CT-015", "REQ-002, REQ-006, REQ-010"),
    ("UT-027", "tests/unit/todoService.test.js", "retorna null para atualização/exclusão inexistente", "EX-003; exclusão nova", "REQ-002, REQ-003"),
    ("UT-028", "tests/unit/todoService.test.js", "remove tarefa existente", "CT-006", "REQ-003"),
    ("UT-029", "tests/unit/todoService.test.js", "reordena em transação e propaga falha do banco", "CT-014; erro novo", "REQ-009, REQ-010"),
]
for test in unit_tests:
    add(*test)


def markdown_table():
    header = "| ID | Arquivo | Teste automatizado | Entrega 1 | Requisito(s) |\n|---|---|---|---|---|"
    body = [
        f"| `{identifier}` | `{file}` | {name} | {manual} | {requirements} |"
        for identifier, file, name, manual, requirements in rows
    ]
    return "\n".join([header, *body])


def tex_escape(value):
    replacements = {
        "\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$",
        "#": r"\#", "_": r"\_", "{": r"\{", "}": r"\}",
        "~": r"\textasciitilde{}", "^": r"\textasciicircum{}",
    }
    return "".join(replacements.get(char, char) for char in value)


def latex_table():
    columns = r"\setlength{\tabcolsep}{3pt}" + "\n" + r"\begin{longtable}{p{1.1cm}p{2.65cm}p{5.1cm}p{2.35cm}p{2.0cm}}"
    title = r"\caption{Matriz completa de rastreabilidade dos testes automatizados}\label{tab:rastreabilidade}\\"
    head = r"\toprule ID & Arquivo & Teste automatizado & Entrega 1 & Requisito(s) \\ \midrule\endfirsthead"
    repeat = r"\toprule ID & Arquivo & Teste automatizado & Entrega 1 & Requisito(s) \\ \midrule\endhead"
    footer = r"\midrule\multicolumn{5}{r}{Continua na próxima página} \\ \endfoot\bottomrule\endlastfoot"
    body = []
    for identifier, file, name, manual, requirements in rows:
        cells = [tex_escape(item) for item in (identifier, file, name, manual, requirements)]
        file_cell = r"\path{" + file + "}"
        name_cell = r"\path{" + name + "}" if name.startswith("test_") else cells[2]
        body.append(r"\texttt{" + cells[0] + "} & " + file_cell + " & " + name_cell + " & " + cells[3] + " & " + cells[4] + r" \\")
    return "\n".join([
        r"\section*{Matriz de rastreabilidade}",
        "A tabela relaciona cada teste de unidade, API e interface aos casos e requisitos da Entrega 1. Cenários identificados como novos ampliam a cobertura inicial.",
        r"\scriptsize",
        columns,
        title,
        head,
        repeat,
        footer,
        *body,
        r"\end{longtable}",
        r"\normalsize",
    ]) + "\n"


table = markdown_table()
docs = ROOT / "docs" / "rastreabilidade.md"
docs.parent.mkdir(parents=True, exist_ok=True)
docs.write_text(
    "# Matriz de rastreabilidade\n\n"
    "A matriz liga cada teste automatizado às referências manuais da Entrega 1 e aos requisitos REQ-001 a REQ-010. `Novo` identifica cenários adicionais.\n\n"
    + table + "\n",
    encoding="utf-8",
)

readme = ROOT / "README.md"
content = readme.read_text(encoding="utf-8")
start_marker = "<!-- TRACEABILITY_BEGIN -->"
end_marker = "<!-- TRACEABILITY_END -->"
start = content.index(start_marker) + len(start_marker)
end = content.index(end_marker)
content = content[:start] + "\n\n" + table + "\n\n" + content[end:]
readme.write_text(content, encoding="utf-8")

latex = ROOT / "relatorio-latex" / "apendices" / "apendice_rastreabilidade_e_evidencias.tex"
latex.parent.mkdir(parents=True, exist_ok=True)
latex.write_text(latex_table(), encoding="utf-8")

print(f"Matriz gerada com {len(rows)} testes ({len(ui_tests)} UI, {len(api_tests)} API, {len(unit_tests)} unidade).")
