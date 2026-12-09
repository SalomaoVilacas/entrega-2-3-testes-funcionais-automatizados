import requests


def test_create_trims_title_and_category(base_url):
    response = requests.post(
        f"{base_url}/api/todos",
        json={"title": "  Organizar projeto  ", "category": "  Projetos  "},
        timeout=3,
    )

    assert response.status_code == 201
    assert response.json()["title"] == "Organizar projeto"
    assert response.json()["category"] == "Projetos"


def test_create_accepts_title_and_category_at_maximum_length(base_url):
    title = "T" * 200
    category = "C" * 80
    response = requests.post(
        f"{base_url}/api/todos",
        json={"title": title, "category": category},
        timeout=3,
    )

    assert response.status_code == 201
    assert response.json()["title"] == title
    assert response.json()["category"] == category


def test_create_rejects_title_above_maximum_length(base_url):
    response = requests.post(
        f"{base_url}/api/todos",
        json={"title": "T" * 201},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json() == {"error": "Title must contain at most 200 characters"}


def test_create_rejects_category_above_maximum_length(base_url):
    response = requests.post(
        f"{base_url}/api/todos",
        json={"title": "Categoria extensa", "category": "C" * 81},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json() == {"error": "Category must contain at most 80 characters"}


def test_update_rejects_whitespace_only_title(base_url):
    created = requests.post(
        f"{base_url}/api/todos", json={"title": "Título original"}, timeout=3
    )
    response = requests.put(
        f"{base_url}/api/todos/{created.json()['id']}",
        json={"title": "   "},
        timeout=3,
    )

    assert response.status_code == 400
    assert response.json() == {"error": "Title is required"}
