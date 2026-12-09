def test_ex002_rejects_unsupported_priority_bug_001(api):
    response = api.post(
        "/api/todos",
        json={"title": "EX002 - Prioridade invalida", "priority": "urgent"},
    )
    assert response.status_code == 400
    expected_error = "Priority must be low, medium, or high"
    assert response.json() == {"error": expected_error}
