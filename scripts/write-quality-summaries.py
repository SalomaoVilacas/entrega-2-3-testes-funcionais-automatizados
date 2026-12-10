from pathlib import Path
import json
import sys


ROOT = Path(__file__).resolve().parents[1]
requested = set(sys.argv[1:])

if not requested or "coverage" in requested:
    summary_path = ROOT / "reports" / "coverage" / "coverage-summary.json"
    if summary_path.exists():
        total = json.loads(summary_path.read_text(encoding="utf-8"))["total"]
        lines = [
            "Resumo de cobertura da suíte unitária",
            f"Linhas: {total['lines']['pct']}% ({total['lines']['covered']}/{total['lines']['total']})",
            f"Instruções: {total['statements']['pct']}% ({total['statements']['covered']}/{total['statements']['total']})",
            f"Funções: {total['functions']['pct']}% ({total['functions']['covered']}/{total['functions']['total']})",
            f"Ramos: {total['branches']['pct']}% ({total['branches']['covered']}/{total['branches']['total']})",
        ]
        (ROOT / "reports" / "coverage" / "summary.txt").write_text(
            "\n".join(lines) + "\n", encoding="utf-8"
        )

if not requested or "mutation" in requested:
    report_path = ROOT / "reports" / "mutation" / "mutation.json"
    if report_path.exists():
        report = json.loads(report_path.read_text(encoding="utf-8"))
        mutants = [
            mutant
            for file in report.get("files", {}).values()
            for mutant in file.get("mutants", [])
        ]
        counts = {}
        for mutant in mutants:
            counts[mutant["status"]] = counts.get(mutant["status"], 0) + 1
        killed = counts.get("Killed", 0)
        score = 100 * killed / len(mutants) if mutants else 0
        lines = [
            "Resumo do teste de mutação (Stryker)",
            f"Mutantes mortos: {killed}/{len(mutants)}",
            f"Escore de mutantes mortos: {score:.2f}%",
            f"Sobreviventes: {counts.get('Survived', 0)}",
            f"Sem cobertura: {counts.get('NoCoverage', 0)}",
            f"Timeouts: {counts.get('Timeout', 0)}",
            f"Erros: {counts.get('RuntimeError', 0) + counts.get('CompileError', 0)}",
        ]
        (ROOT / "reports" / "mutation" / "score.txt").write_text(
            "\n".join(lines) + "\n", encoding="utf-8"
        )
