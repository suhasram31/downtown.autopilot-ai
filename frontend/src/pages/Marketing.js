import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, MessageCircle, Mail, Globe, Megaphone, ImageIcon, Sparkles, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { API } from "@/lib/api";
import { toast } from "sonner";

const KINDS = [
  { key: "instagram", label: "Instagram Post", icon: Instagram, tint: "from-pink-500 to-purple-600" },
  { key: "facebook", label: "Facebook Caption", icon: Facebook, tint: "from-blue-500 to-blue-700" },
  { key: "whatsapp", label: "WhatsApp Campaign", icon: MessageCircle, tint: "from-green-500 to-emerald-600" },
  { key: "email", label: "Email Campaign", icon: Mail, tint: "from-red-500 to-rose-600" },
  { key: "seo", label: "SEO Blog", icon: Globe, tint: "from-cyan-500 to-blue-600" },
  { key: "ad", label: "Ad Copy", icon: Megaphone, tint: "from-amber-500 to-orange-600" },
  { key: "banner", label: "Promotional Banner", icon: ImageIcon, tint: "from-violet-500 to-fuchsia-600" },
];

export default function Marketing() {
  const [kind, setKind] = useState("instagram");
  const [topic, setTopic] = useState("Weekend offer: 20% off on all snacks");
  const [tone, setTone] = useState("friendly");
  const [output, setOutput] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!topic.trim() || busy) return;
    setOutput("");
    setBusy(true);
    try {
      const res = await fetch(`${API}/ai/marketing`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, topic, tone }),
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
          setOutput((o) => o + payload);
        }
      }
    } catch {
      toast.error("Generation failed. Try again.");
    } finally {
      setBusy(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
    toast.success("Copied to clipboard");
  };

  const active = KINDS.find(k => k.key === kind);

  return (
    <div className="max-w-[1500px] mx-auto space-y-6" data-testid="marketing-page">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Marketing Center</div>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">AI Content Studio</h1>
        <p className="text-sm text-muted-foreground mt-1">Generate campaigns across every channel in seconds.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {KINDS.map(k => {
          const Icon = k.icon;
          const active = k.key === kind;
          return (
            <button
              key={k.key}
              data-testid={`marketing-kind-${k.key}`}
              onClick={() => { setKind(k.key); setOutput(""); }}
              className={`rounded-2xl p-4 border transition text-left ${active ? "border-primary bg-primary/5 shadow-md" : "border-border bg-card hover:border-primary/40"}`}
            >
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${k.tint} grid place-items-center mb-3`}><Icon className="w-4 h-4 text-white"/></div>
              <div className="text-xs font-semibold leading-tight">{k.label}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Configure</div>
            <div className="font-heading text-lg font-bold mt-1">Brief the AI</div>
          </div>
          <div>
            <Label>Topic / Offer</Label>
            <Textarea
              data-testid="marketing-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Weekend offer: 20% off on all snacks"
              className="mt-1 rounded-xl min-h-[100px]"
            />
          </div>
          <div>
            <Label>Tone</Label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger className="mt-1 rounded-xl"><SelectValue/></SelectTrigger>
              <SelectContent>
                <SelectItem value="friendly">Friendly</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="playful">Playful</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            data-testid="marketing-generate-btn"
            onClick={generate}
            disabled={busy || !topic.trim()}
            className="w-full h-11 rounded-xl gap-2 bg-gradient-to-tr from-blue-600 to-purple-600 shadow-lg shadow-purple-600/20"
          >
            <Sparkles className="w-4 h-4"/>{busy ? "Generating…" : `Generate ${active?.label || ""}`}
          </Button>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Output</div>
              <div className="font-heading text-lg font-bold mt-1">AI-generated copy</div>
            </div>
            {output && (
              <Button size="sm" variant="outline" onClick={copy} className="rounded-lg gap-1" data-testid="marketing-copy-btn">
                {copied ? <Check className="w-3 h-3"/> : <Copy className="w-3 h-3"/>} Copy
              </Button>
            )}
          </div>
          <div
            data-testid="marketing-output"
            className="min-h-[280px] rounded-xl bg-secondary/40 p-4 text-sm whitespace-pre-wrap leading-relaxed"
          >
            {output || <span className="text-muted-foreground">Click Generate to create high-converting copy in seconds…</span>}
            {busy && <span className="inline-block w-1.5 h-4 align-middle bg-primary ml-1 animate-pulse rounded-sm"/>}
          </div>
        </div>
      </div>
    </div>
  );
}
