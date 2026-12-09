import os
from pathlib import Path
import shutil
import sqlite3
import subprocess
import time

import pytest
import requests


ROOT = Path(__file__).resolve().parents[2]
DB_PATH = ROOT / "test-data" / "api.sqlite"
PORT = int(os.environ.get("API_TEST_PORT", "3102"))
BASE_URL = f"http://127.0.0.1:{PORT}"


def _is_test_server_ready() -> bool:
    try:
        response = requests.get(f"{BASE_URL}/api/health", timeout=0.5)
        return response.ok and response.json().get("mode") == "test"
    except (requests.RequestException, ValueError):
        return False


@pytest.fixture(scope="session")
def api_server():
    (ROOT / "reports" / "api").mkdir(parents=True, exist_ok=True)
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    process = None
    log_handle = None

    if not _is_test_server_ready():
        if shutil.which("node") is None:
            pytest.fail("Node.js não está disponível no PATH.")
        log_handle = (ROOT / "reports" / "api" / "server.log").open("w", encoding="utf-8")
        environment = os.environ.copy()
        environment.update({
            "DB_PATH": str(DB_PATH),
            "PORT": str(PORT),
            "NODE_ENV": "test",
        })
        process = subprocess.Popen(
            ["node", "server/index.js"],
            cwd=ROOT,
            env=environment,
            stdout=log_handle,
            stderr=subprocess.STDOUT,
        )

        deadline = time.monotonic() + 20
        while time.monotonic() < deadline:
            if _is_test_server_ready():
                break
            if process.poll() is not None:
                log_handle.flush()
                pytest.fail(f"Backend de teste encerrou. Consulte {ROOT / 'reports/api/server.log'}")
            time.sleep(0.1)
        else:
            process.terminate()
            pytest.fail("Backend de teste não ficou pronto em 20 segundos.")

    try:
        yield BASE_URL
    finally:
        if process is not None:
            process.terminate()
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()
                process.wait(timeout=5)
        if log_handle is not None:
            log_handle.close()


@pytest.fixture(autouse=True)
def reset_database(api_server):
    with sqlite3.connect(DB_PATH) as connection:
        connection.execute("DELETE FROM todos")
        connection.execute("DELETE FROM sqlite_sequence WHERE name = 'todos'")
        connection.commit()


@pytest.fixture
def base_url(api_server):
    return api_server
