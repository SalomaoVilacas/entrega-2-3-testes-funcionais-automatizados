import requests


def create_todo(base_url, title, category="", priority="medium"):
    response = requests.post(
        f"{base_url}/api/todos",
        json={"title": title, "category": category, "priority": priority},
        timeout=3,
    )
    assert response.status_code == 201
    return response.json()


def test_api_001_get_lists_json_todos(base_url):
    response = requests.get(f"{base_url}/api/todos", timeout=3)

    assert response.status_code == 200
    assert response.json() == []


def test_ct002_post_uses_documented_defaults(base_url):
    response = requests.post(
        f"{base_url}/api/todos", json={"title": "CT002 - Tarefa simples"}, timeout=3
    )

    assert response.status_code == 201
    todo = response.json()
    assert isinstance(todo["id"], int)
    assert todo["title"] == "CT002 - Tarefa simples"
    assert todo["category"] == ""
    assert todo["priority"] == "medium"
    assert todo["completed"] == 0
    assert isinstance(todo["sort_order"], int)
    assert isinstance(todo["created_at"], str)


def test_ct003_rejects_empty_title(base_url):
    response = requests.post(f"{base_url}/api/todos", json={"title": ""}, timeout=3)

    assert response.status_code == 400
    assert response.json() == {"error": "Title is required"}


def test_ct004_accepts_one_character_title(base_url):
    response = requests.post(f"{base_url}/api/todos", json={"title": "A"}, timeout=3)

    assert response.status_code == 201
    assert response.json()["title"] == "A"


def test_ex001_rejects_whitespace_only_title(base_url):
    response = requests.post(f"{base_url}/api/todos", json={"title": "   "}, timeout=3)

    assert response.status_code == 400
    assert response.json() == {"error": "Title is required"}


def test_ct005_put_updates_title_and_priority_without_changing_identity(base_url):
    original = create_todo(base_url, "CT005 - Original", "Faculdade", "high")
    response = requests.put(
        f"{base_url}/api/todos/{original['id']}",
        json={"title": "CT005 - Atualizada", "priority": "low"},
        timeout=3,
    )

    assert response.status_code == 200
    updated = response.json()
    assert updated["id"] == original["id"]
    assert updated["title"] == "CT005 - Atualizada"
    assert updated["category"] == "Faculdade"
    assert updated["priority"] == "low"
    assert updated["completed"] == 0


def test_ex003_put_returns_404_for_missing_todo(base_url):
    response = requests.put(f"{base_url}/api/todos/9999", json={"title": "Inexistente"}, timeout=3)

    assert response.status_code == 404
    assert response.json() == {"error": "Todo not found"}


def test_ct007_ct008_completion_transitions_persist(base_url):
    todo = create_todo(base_url, "CT007/008 - Estado")

    completed = requests.put(
        f"{base_url}/api/todos/{todo['id']}", json={"completed": True}, timeout=3
    )
    reopened = requests.put(
        f"{base_url}/api/todos/{todo['id']}", json={"completed": False}, timeout=3
    )
    listed = requests.get(f"{base_url}/api/todos", timeout=3)

    assert completed.status_code == 200
    assert completed.json()["completed"] == 1
    assert reopened.status_code == 200
    assert reopened.json()["completed"] == 0
    assert listed.json()[0]["completed"] == 0


def test_ct006_delete_removes_todo_from_listing(base_url):
    todo = create_todo(base_url, "CT006 - Excluir")
    response = requests.delete(f"{base_url}/api/todos/{todo['id']}", timeout=3)

    assert response.status_code == 200
    assert response.json() == {"success": True}
    assert requests.get(f"{base_url}/api/todos", timeout=3).json() == []


def test_api_002_delete_returns_404_for_missing_id(base_url):
    response = requests.delete(f"{base_url}/api/todos/9999", timeout=3)

    assert response.status_code == 404
    assert response.json() == {"error": "Todo not found"}


def test_ct010_priority_can_be_changed_sequentially(base_url):
    todo = create_todo(base_url, "CT010 - Prioridade", priority="medium")
    high = requests.put(
        f"{base_url}/api/todos/{todo['id']}", json={"priority": "high"}, timeout=3
    )
    low = requests.put(
        f"{base_url}/api/todos/{todo['id']}", json={"priority": "low"}, timeout=3
    )

    assert high.status_code == 200
    assert high.json()["priority"] == "high"
    assert low.status_code == 200
    assert low.json()["priority"] == "low"


def test_ct011_get_search_matches_partial_title(base_url):
    create_todo(base_url, "CT011 - Projeto Alpha")
    create_todo(base_url, "CT011 - Comprar alimentos")
    response = requests.get(f"{base_url}/api/todos", params={"search": "Projeto"}, timeout=3)

    assert response.status_code == 200
    assert [todo["title"] for todo in response.json()] == ["CT011 - Projeto Alpha"]


def test_ct012_combined_category_and_priority_filters_match(base_url):
    create_todo(base_url, "CT012 - Faculdade High", "CT012-Faculdade", "high")
    create_todo(base_url, "CT012 - Faculdade Low", "CT012-Faculdade", "low")
    create_todo(base_url, "CT012 - Pessoal High", "CT012-Pessoal", "high")
    response = requests.get(
        f"{base_url}/api/todos",
        params={"category": "CT012-Faculdade", "priority": "high"},
        timeout=3,
    )

    assert response.status_code == 200
    assert [todo["title"] for todo in response.json()] == ["CT012 - Faculdade High"]


def test_ct013_combined_filters_can_return_an_empty_list(base_url):
    create_todo(base_url, "CT013 - Faculdade Low", "CT013-Faculdade", "low")
    create_todo(base_url, "CT013 - Pessoal High", "CT013-Pessoal", "high")
    response = requests.get(
        f"{base_url}/api/todos",
        params={"category": "CT013-Faculdade", "priority": "high"},
        timeout=3,
    )

    assert response.status_code == 200
    assert response.json() == []


def test_ct014_reorder_persists_requested_order(base_url):
    first = create_todo(base_url, "CT014 - Primeiro")
    second = create_todo(base_url, "CT014 - Segundo")
    third = create_todo(base_url, "CT014 - Terceiro")
    response = requests.put(
        f"{base_url}/api/todos/reorder",
        json={"orderedIds": [third["id"], first["id"], second["id"]]},
        timeout=3,
    )

    assert response.status_code == 200
    assert response.json() == {"success": True}
    listed = requests.get(f"{base_url}/api/todos", timeout=3)
    assert [todo["id"] for todo in listed.json()] == [third["id"], first["id"], second["id"]]


def test_api_003_reorder_rejects_wrong_shape_and_duplicate_ids(base_url):
    wrong_shape = requests.put(
        f"{base_url}/api/todos/reorder", json={"orderedIds": "1,2"}, timeout=3
    )
    duplicates = requests.put(
        f"{base_url}/api/todos/reorder", json={"orderedIds": [1, 1]}, timeout=3
    )

    assert wrong_shape.status_code == 400
    assert wrong_shape.json() == {"error": "orderedIds array is required"}
    assert duplicates.status_code == 400
    assert duplicates.json() == {"error": "orderedIds cannot contain duplicates"}


def test_api_004_malformed_json_has_json_error_body(base_url):
    response = requests.put(
        f"{base_url}/api/todos/reorder",
        data="{",
        headers={"Content-Type": "application/json"},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json() == {"error": "Invalid JSON payload"}


def test_api_005_primitive_json_create_payload_returns_json_error(base_url):
    response = requests.post(f"{base_url}/api/todos", json=7, timeout=3)

    assert response.status_code == 400
    assert response.json() == {"error": "Invalid JSON payload"}
