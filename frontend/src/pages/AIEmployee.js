import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, User, Bot, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SUGGESTED_PROMPTS } from "@/lib/mockData";
import { API } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const AIBubble = ({ text, streaming }) => (
  <div className="flex items-start gap-3 max-w-3xl">
    <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center shrink-0 shadow-md">
      <Sparkles className="w-4 h-4 text-white" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-xs text-muted-foreground mb-1 font-semibold">AutoPilot AI</div>
      <div className="rounded-2xl rounded-tl-sm px-4 py-3 bg-white dark:bg-card border border-purple-100 dark:border-white/5 shadow-sm ai-prose text-[15px] leading-relaxed whitespace-pre-wrap">
        {text || <span className="text-muted-foreground">Thinking…</span>}
        {streaming && <span className="inline-block w-1.5 h-4 align-middle bg-primary ml-1 animate-pulse rounded-sm"/>}
      </div>
    </div>
  </div>
);

const UserBubble = ({ text }) => (
  <div className="flex items-start gap-3 max-w-3xl ml-auto justify-end">
    <div className="flex-1 min-w-0 flex flex-col items-end">
      <div className="text-xs text-muted-foreground mb-1 font-semibold">You</div>
      <div className="rounded-2xl rounded-tr-sm px-4 py-3 bg-gradient-to-tr from-blue-600 to-blue-700 text-white shadow-md text-[15px] leading-relaxed">
        {text}
      </div>
    </div>
    <div className="w-8 h-8 rounded-xl bg-secondary grid place-items-center shrink-0">
      <User className="w-4 h-4"/>
    </div>
  </div>
);

export default function AIEmployee() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef(null);
  const sessionRef = useRef(`chat_${Date.now()}`);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async (text) => {
    const msg = text.trim();
    if (!msg || streaming) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content: msg }, { role: "assistant", content: "" }]);
    setStreaming(true);

    try {
      const res = await fetch(`${API}/ai/chat`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, session_id: sessionRef.current }),
      });
      if (!res.ok || !res.body) throw new Error("stream failed");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop();
        for (const p of parts) {
          if (!p.startsWith("data: ")) continue;
          const payload = p.slice(6);
          if (payload === "[DONE]") continue;
          setMessages((m) => {
            const copy = [...m];
            copy[copy.length - 1] = {
              role: "assistant",
              content: (copy[copy.length - 1].content || "") + payload,
            };
            return copy;
          });
        }
      }
    } catch (e) {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "assistant", content: "Sorry — I couldn't reach the AI service. Please try again." };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  };

  const empty = messages.length === 0;

  return (
    <div className="relative min-h-[calc(100vh-8rem)] -m-6 lg:-m-8 p-6 lg:p-10 mesh-bg" data-testid="ai-employee-page">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 reveal-up">
          <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full glass mb-4">
            <Zap className="w-3.5 h-3.5 text-purple-600"/>
            <span>Powered by Claude Sonnet · Live</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
            Meet your <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">AI Employee</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">Chat once. It runs your business.</p>
        </div>

        {/* Chat container */}
        <div className="glass rounded-3xl shadow-2xl overflow-hidden">
          <div ref={scrollRef} className="h-[min(60vh,560px)] overflow-y-auto p-6 space-y-6" data-testid="chat-scroll">
            {empty ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 grid place-items-center shadow-2xl mb-4">
                  <Sparkles className="w-7 h-7 text-white"/>
                </div>
                <div className="font-heading text-xl font-bold">Hi {user?.name?.split(" ")[0] || "there"}, how can I help today?</div>
                <div className="text-sm text-muted-foreground mt-1">Try one of the prompts below or type your own.</div>
              </div>
            ) : (
              <AnimatePresence>
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {m.role === "user"
                      ? <UserBubble text={m.content}/>
                      : <AIBubble text={m.content} streaming={streaming && i === messages.length - 1}/>
                    }
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Suggested prompts */}
          <div className="px-4 pt-2 pb-3 border-t border-white/40 dark:border-white/5 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {SUGGESTED_PROMPTS.map((p, i) => (
                <button
                  key={i}
                  data-testid={`prompt-${i}`}
                  onClick={() => send(p)}
                  disabled={streaming}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-white/60 dark:border-white/10 transition whitespace-nowrap"
                >{p}</button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="p-3 border-t border-white/40 dark:border-white/5 flex items-center gap-2 bg-white/40 dark:bg-black/20"
          >
            <input
              data-testid="ai-chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AutoPilot anything…  e.g. 'Generate invoice for Rahul ₹2500'"
              className="flex-1 bg-transparent outline-none px-3 py-3 text-[15px] placeholder:text-muted-foreground"
              disabled={streaming}
            />
            <Button
              data-testid="ai-send-btn"
              type="submit"
              disabled={streaming || !input.trim()}
              className="rounded-xl h-10 w-10 p-0 bg-gradient-to-tr from-blue-600 to-purple-600 shadow-lg shadow-purple-600/20"
            >
              <Send className="w-4 h-4"/>
            </Button>
          </form>
        </div>

        <div className="text-center text-[11px] text-muted-foreground mt-4">
          AutoPilot AI can make mistakes. Verify critical numbers.
        </div>
      </div>
    </div>
  );
}
