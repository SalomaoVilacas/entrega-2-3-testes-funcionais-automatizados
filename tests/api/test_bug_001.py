import requests


def test_ex002_rejects_unsupported_priority_bug_001(base_url):
    response = requests.post(
        f"{base_url}/api/todos",
        json={"title": "EX002 - Prioridade invalida", "priority": "urgent"},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json() == {"error": "Priority must be low, medium, or high"}


def test_put_rejects_unsupported_priority(base_url):
    created = requests.post(
        f"{base_url}/api/todos",
        json={"title": "Tarefa para editar"},
        timeout=3,
    )

    response = requests.put(
        f"{base_url}/api/todos/{created.json()['id']}",
        json={"priority": "urgent"},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json() == {"error": "Priority must be low, medium, or high"}
