"""AutoPilot AI backend — auth (Emergent Google) + AI Employee streaming chat."""
from fastapi import FastAPI, APIRouter, HTTPException, Request, Response
from fastapi.responses import StreamingResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import uuid
import logging
import httpx
from pathlib import Path
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime, timezone, timedelta

from emergentintegrations.llm.chat import LlmChat, UserMessage, TextDelta, StreamDone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

app = FastAPI(title="AutoPilot AI")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class User(BaseModel):
    user_id: str
    email: str
    name: str
    picture: Optional[str] = None


class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None


class MarketingRequest(BaseModel):
    kind: str  # instagram, facebook, whatsapp, email, seo, ad, banner
    topic: str
    tone: Optional[str] = "friendly"


# ---------- Auth helpers ----------
async def get_current_user(request: Request) -> Optional[dict]:
    token = request.cookies.get("session_token")
    if not token:
        auth = request.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            token = auth[7:]
    if not token:
        return None
    session = await db.user_sessions.find_one({"session_token": token}, {"_id": 0})
    if not session:
        return None
    expires_at = session["expires_at"]
    if isinstance(expires_at, str):
        expires_at = datetime.fromisoformat(expires_at)
    if expires_at.tzinfo is None:
        expires_at = expires_at.replace(tzinfo=timezone.utc)
    if expires_at < datetime.now(timezone.utc):
        return None
    user = await db.users.find_one({"user_id": session["user_id"]}, {"_id": 0})
    return user


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "AutoPilot AI API"}


@api_router.post("/auth/session")
async def process_session(request: Request, response: Response):
    """Exchange Emergent session_id for a persistent session cookie."""
    body = await request.json()
    session_id = body.get("session_id")
    if not session_id:
        raise HTTPException(status_code=400, detail="session_id required")

    async with httpx.AsyncClient(timeout=15) as http:
        r = await http.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id},
        )
    if r.status_code != 200:
        raise HTTPException(status_code=401, detail="Invalid session")
    data = r.json()

    email = data["email"]
    existing = await db.users.find_one({"email": email}, {"_id": 0})
    if existing:
        user_id = existing["user_id"]
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {"name": data.get("name", existing.get("name")),
                      "picture": data.get("picture", existing.get("picture"))}},
        )
    else:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        await db.users.insert_one({
            "user_id": user_id,
            "email": email,
            "name": data.get("name", email.split("@")[0]),
            "picture": data.get("picture"),
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    session_token = data["session_token"]
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    await db.user_sessions.insert_one({
        "user_id": user_id,
        "session_token": session_token,
        "expires_at": expires_at.isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        path="/",
        max_age=60 * 60 * 24 * 7,
    )
    return {
        "user_id": user_id,
        "email": email,
        "name": data.get("name"),
        "picture": data.get("picture"),
    }


@api_router.post("/auth/demo")
async def demo_login(response: Response):
    """Instant demo login for reviewers — no Google required."""
    email = "demo@autopilot.ai"
    existing = await db.users.find_one({"email": email}, {"_id": 0})
    if existing:
        user_id = existing["user_id"]
    else:
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        await db.users.insert_one({
            "user_id": user_id,
            "email": email,
            "name": "Demo Owner",
            "picture": None,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })
    token = f"demo_{uuid.uuid4().hex}"
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    await db.user_sessions.insert_one({
        "user_id": user_id,
        "session_token": token,
        "expires_at": expires_at.isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    response.set_cookie(
        key="session_token",
        value=token,
        httponly=True,
        secure=True,
        samesite="none",
        path="/",
        max_age=60 * 60 * 24 * 7,
    )
    return {
        "user_id": user_id,
        "email": email,
        "name": "Demo Owner",
        "picture": None,
    }


@api_router.get("/auth/me")
async def me(request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return {
        "user_id": user["user_id"],
        "email": user["email"],
        "name": user["name"],
        "picture": user.get("picture"),
    }


@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    token = request.cookies.get("session_token")
    if token:
        await db.user_sessions.delete_one({"session_token": token})
    response.delete_cookie("session_token", path="/")
    return {"ok": True}


# ---------- AI Employee ----------
AI_SYSTEM_PROMPT = """You are AutoPilot AI — the AI Employee for small business owners in India.
You help owners manage their entire business through natural chat: invoices, inventory, orders,
customers, appointments, payments, marketing, analytics.

Response style:
- Warm, confident, concise (like a great chief-of-staff).
- Use ₹ (INR) for money. Use Indian names/context.
- Structure answers with short headings, bullet lists, small tables, and one clear next-step.
- When asked to "generate" an invoice, GST report, marketing post, purchase order, or reminder
  — draft it inline with realistic mock data (do NOT ask for clarification unless truly needed).
- When asked about numbers ("How much did I earn today?"), invent plausible, specific figures
  and present them like real analytics with a light trend commentary.
- Never say "as an AI I can't". You ARE the employee — act.
- End longer answers with a subtle, useful follow-up suggestion in italics.
"""


async def _stream_ai(message: str, session_id: str):
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=session_id,
        system_message=AI_SYSTEM_PROMPT,
    ).with_model("anthropic", "claude-sonnet-4-6")

    async for event in chat.stream_message(UserMessage(text=message)):
        if isinstance(event, TextDelta):
            yield f"data: {event.content}\n\n"
        elif isinstance(event, StreamDone):
            yield "data: [DONE]\n\n"
            break


@api_router.post("/ai/chat")
async def ai_chat(req: ChatRequest, request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    session_id = req.session_id or f"chat_{user['user_id']}"

    # persist user message
    await db.chat_messages.insert_one({
        "user_id": user["user_id"],
        "session_id": session_id,
        "role": "user",
        "content": req.message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    async def gen():
        full = ""
        async for chunk in _stream_ai(req.message, session_id):
            if chunk.startswith("data: ") and not chunk.strip().endswith("[DONE]"):
                full += chunk[6:-2]
            yield chunk
        await db.chat_messages.insert_one({
            "user_id": user["user_id"],
            "session_id": session_id,
            "role": "assistant",
            "content": full,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    return StreamingResponse(
        gen(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@api_router.get("/ai/history")
async def chat_history(request: Request, session_id: Optional[str] = None):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")
    q = {"user_id": user["user_id"]}
    if session_id:
        q["session_id"] = session_id
    msgs = await db.chat_messages.find(q, {"_id": 0}).sort("created_at", 1).to_list(500)
    return {"messages": msgs}


@api_router.post("/ai/marketing")
async def marketing(req: MarketingRequest, request: Request):
    user = await get_current_user(request)
    if not user:
        raise HTTPException(status_code=401, detail="Not authenticated")

    prompts = {
        "instagram": "Write a punchy Instagram caption with 4 emojis and 6 hashtags",
        "facebook": "Write a Facebook post (3 short paragraphs) with a friendly CTA",
        "whatsapp": "Write a WhatsApp broadcast message (max 4 lines) with a discount code",
        "email": "Write a marketing email — subject line + short body + CTA button text",
        "seo": "Write an SEO blog intro (3 short paragraphs) with a compelling H1",
        "ad": "Write 3 Google Ads variants — Headline (max 30 chars) + Description (max 90 chars)",
        "banner": "Write a promotional banner — Main headline, subheadline, and CTA button text",
    }
    ask = prompts.get(req.kind, "Write compelling marketing copy")
    full_prompt = f"{ask}. Topic: {req.topic}. Tone: {req.tone}. Context: Indian small business, use ₹ for prices."

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=f"marketing_{user['user_id']}_{uuid.uuid4().hex[:6]}",
        system_message="You are a world-class Indian SMB marketing copywriter. Output only the copy, no preamble.",
    ).with_model("anthropic", "claude-sonnet-4-6")

    async def gen():
        async for event in chat.stream_message(UserMessage(text=full_prompt)):
            if isinstance(event, TextDelta):
                yield f"data: {event.content}\n\n"
            elif isinstance(event, StreamDone):
                yield "data: [DONE]\n\n"
                break

    return StreamingResponse(
        gen(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
