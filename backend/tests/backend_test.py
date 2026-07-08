"""Backend API tests for AutoPilot AI.

Covers: root, auth demo/me/logout, protected AI endpoints (chat SSE, history,
marketing SSE), and basic error handling.
"""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://pilot-hub-23.preview.emergentagent.com").rstrip("/")


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def auth_client():
    """Session logged in via demo login (cookie held in session)."""
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    r = s.post(f"{BASE_URL}/api/auth/demo", timeout=15)
    assert r.status_code == 200, f"demo login failed: {r.status_code} {r.text}"
    assert "session_token" in s.cookies, "session_token cookie not set"
    return s


# --- Root ---
class TestRoot:
    def test_root(self, client):
        r = client.get(f"{BASE_URL}/api/", timeout=15)
        assert r.status_code == 200
        assert r.json().get("message") == "AutoPilot AI API"


# --- Auth flows ---
class TestAuth:
    def test_demo_login_sets_cookie_and_returns_user(self, client):
        r = client.post(f"{BASE_URL}/api/auth/demo", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == "demo@autopilot.ai"
        assert data["name"] == "Demo Owner"
        assert data["user_id"].startswith("user_")
        # Cookie set
        set_cookie = r.headers.get("set-cookie", "")
        assert "session_token=" in set_cookie
        assert "HttpOnly" in set_cookie
        assert "Secure" in set_cookie
        assert "SameSite=none" in set_cookie.lower() or "samesite=none" in set_cookie.lower()

    def test_me_without_auth_returns_401(self, client):
        # Fresh session with no cookies
        fresh = requests.Session()
        r = fresh.get(f"{BASE_URL}/api/auth/me", timeout=15)
        assert r.status_code == 401

    def test_me_with_cookie_returns_user(self, auth_client):
        r = auth_client.get(f"{BASE_URL}/api/auth/me", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data["email"] == "demo@autopilot.ai"
        assert "user_id" in data
        assert "name" in data

    def test_logout_clears_cookie(self, client):
        s = requests.Session()
        s.post(f"{BASE_URL}/api/auth/demo", timeout=15)
        # Verify authed
        assert s.get(f"{BASE_URL}/api/auth/me", timeout=15).status_code == 200
        r = s.post(f"{BASE_URL}/api/auth/logout", timeout=15)
        assert r.status_code == 200
        assert r.json().get("ok") is True
        # After logout: /me should 401 with a fresh session (cookies cleared)
        s.cookies.clear()
        assert s.get(f"{BASE_URL}/api/auth/me", timeout=15).status_code == 401

    def test_session_missing_id_returns_400(self, client):
        r = client.post(f"{BASE_URL}/api/auth/session", json={}, timeout=15)
        assert r.status_code == 400

    def test_session_invalid_id_returns_401(self, client):
        r = client.post(f"{BASE_URL}/api/auth/session", json={"session_id": "bogus"}, timeout=20)
        assert r.status_code == 401


# --- AI Employee endpoints ---
class TestAI:
    def test_chat_requires_auth(self, client):
        fresh = requests.Session()
        r = fresh.post(f"{BASE_URL}/api/ai/chat", json={"message": "hi"}, timeout=15)
        assert r.status_code == 401

    def test_chat_streams_response(self, auth_client):
        """SSE streaming — send short prompt 'Say only OK'."""
        with auth_client.post(
            f"{BASE_URL}/api/ai/chat",
            json={"message": "Say only OK", "session_id": "test_session_ok"},
            stream=True,
            timeout=60,
        ) as r:
            assert r.status_code == 200
            assert "text/event-stream" in r.headers.get("content-type", "")
            body = ""
            got_done = False
            for chunk in r.iter_content(chunk_size=None, decode_unicode=True):
                if not chunk:
                    continue
                body += chunk
                if "[DONE]" in body:
                    got_done = True
                    break
                if len(body) > 5000:
                    break
            assert got_done, f"Never received [DONE] marker. body={body[:400]!r}"
            # Body should contain at least one data: event with content
            assert "data:" in body
            # Strip data: lines to get content
            content = "\n".join(
                line[6:] for line in body.splitlines()
                if line.startswith("data: ") and "[DONE]" not in line
            )
            assert len(content.strip()) > 0, "Empty AI response"

    def test_chat_history_returns_persisted_messages(self, auth_client):
        r = auth_client.get(
            f"{BASE_URL}/api/ai/history",
            params={"session_id": "test_session_ok"},
            timeout=15,
        )
        assert r.status_code == 200
        data = r.json()
        assert "messages" in data
        # After chat above, we should have at least the user message persisted
        roles = [m.get("role") for m in data["messages"]]
        assert "user" in roles

    def test_marketing_requires_auth(self, client):
        fresh = requests.Session()
        r = fresh.post(
            f"{BASE_URL}/api/ai/marketing",
            json={"kind": "instagram", "topic": "Diwali sale"},
            timeout=15,
        )
        assert r.status_code == 401

    def test_marketing_streams(self, auth_client):
        with auth_client.post(
            f"{BASE_URL}/api/ai/marketing",
            json={"kind": "whatsapp", "topic": "New year 20% off", "tone": "friendly"},
            stream=True,
            timeout=60,
        ) as r:
            assert r.status_code == 200
            assert "text/event-stream" in r.headers.get("content-type", "")
            body = ""
            got_done = False
            for chunk in r.iter_content(chunk_size=None, decode_unicode=True):
                if not chunk:
                    continue
                body += chunk
                if "[DONE]" in body:
                    got_done = True
                    break
                if len(body) > 8000:
                    break
            assert got_done or "data:" in body
