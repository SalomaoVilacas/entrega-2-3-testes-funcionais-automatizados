from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
VENV = ROOT / ".venv"
PYTHON = VENV / "bin" / "python"
REQUIREMENTS = ROOT / "tests" / "api" / "requirements.txt"


def run(*args: str) -> None:
    subprocess.run(args, cwd=ROOT, check=True)


if not PYTHON.exists():
    run(sys.executable, "-m", "venv", str(VENV))

dependencies_ready = subprocess.run(
    [str(PYTHON), "-c", "import pytest, requests, pytest_html"],
    cwd=ROOT,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
).returncode == 0
if not dependencies_ready:
    run(
        str(PYTHON), "-m", "pip", "install", "--no-cache-dir",
        "--disable-pip-version-check", "-r", str(REQUIREMENTS),
    )
(ROOT / "reports" / "api").mkdir(parents=True, exist_ok=True)
run(
    str(PYTHON), "-m", "pytest", "tests/api", "-q",
    f"--html={ROOT / 'reports' / 'api' / 'report.html'}", "--self-contained-html",
    f"--junitxml={ROOT / 'reports' / 'api' / 'junit.xml'}",
)
