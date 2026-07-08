# Auth Testing Playbook (AutoPilot AI)

## Fast path — Demo login
```
curl -i -X POST "$REACT_APP_BACKEND_URL/api/auth/demo"
# Copy the session_token cookie from Set-Cookie
curl -X GET "$REACT_APP_BACKEND_URL/api/auth/me" \
  -H "Cookie: session_token=<token>"
```

## Emergent Google Auth
1. Frontend redirects to `https://auth.emergentagent.com/?redirect=<origin>/dashboard`
2. User authenticates, lands at `<origin>/dashboard#session_id=<id>`
3. Frontend sends `session_id` to `POST /api/auth/session` (with credentials)
4. Backend calls `https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data`
5. Backend sets `session_token` httpOnly cookie (7 days)
6. Frontend calls `GET /api/auth/me` to verify

## Browser Playwright test
```python
await page.context.add_cookies([{
    "name": "session_token",
    "value": "<demo_token_from_step_above>",
    "domain": "<your-preview-host>",
    "path": "/",
    "httpOnly": True,
    "secure": True,
    "sameSite": "None"
}])
await page.goto(f"{FRONTEND_URL}/dashboard")
```

## Endpoints
- POST `/api/auth/session` — exchange session_id → cookie
- POST `/api/auth/demo` — instant demo cookie
- GET `/api/auth/me` — current user (401 if not authed)
- POST `/api/auth/logout` — clear cookie
- POST `/api/ai/chat` — SSE stream (Claude Sonnet 4.6)
- GET `/api/ai/history` — chat history
- POST `/api/ai/marketing` — SSE stream marketing copy
